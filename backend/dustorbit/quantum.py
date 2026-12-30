"""Agent-composed QUBO solved with QAOA in PennyLane.

Every agent adds its own terms to one shared cost over 10 yes/no choices:
  x0..x4  send a mist cart to site i          (exactly `kx` carts)
  y0..y4  put a mobile dust sensor at site j  (exactly `ky` sensors)
The circuit starts in, and never leaves, the set of plans with the right number of carts
and sensors (Dicke start state + XY mixer), so no penalty weights are needed.
This runs on a classical simulator. With 10 choices a normal computer finds the exact
answer instantly; no quantum advantage is claimed.
"""
from __future__ import annotations
import itertools, functools
import numpy as np
import pennylane as qml
from pennylane import numpy as pnp

N = 5
DEV = qml.device("default.qubit", wires=2 * N)
BITS = np.array(list(itertools.product([0, 1], repeat=2 * N)))
PAIRS = list(itertools.combinations(range(N), 2))
MIX = [p for a in (0, N) for p in [(a + i, a + j) for i, j in PAIRS]]


def energies(Q):
    """Cost of each of the 1024 plans for an upper-triangular matrix Q."""
    return np.einsum("bi,ij,bj->b", BITS, Q, BITS)


@functools.lru_cache
def feasible(kx, ky):
    return (BITS[:, :N].sum(1) == kx) & (BITS[:, N:].sum(1) == ky)


def scale(Q, kx=2, ky=2):
    e = energies(Q)[feasible(kx, ky)]
    return float(e.std()) or 1.0


def _ising(Q):
    """x = (1 - z) / 2  ->  sum h_i z_i + sum J_ij z_i z_j (constant dropped)."""
    J = np.triu(Q, 1) / 4
    h = -np.diag(Q) / 2 - (J.sum(0) + J.sum(1))
    return h, J


@qml.qnode(DEV, interface="autograd")
def circuit(gam, bet, h, J, start):
    qml.StatePrep(start, wires=range(2 * N))
    for g, b in zip(gam, bet):
        for i in range(2 * N):
            qml.RZ(2 * g * h[i], wires=i)
        for i in range(2 * N):
            for j in range(i + 1, 2 * N):
                if J[i, j] != 0:
                    qml.IsingZZ(2 * g * J[i, j], wires=[i, j])
        for a, c in MIX:
            qml.IsingXY(b, wires=[a, c])
    return qml.probs(wires=range(2 * N))


def _start(kx, ky):
    v = feasible(kx, ky).astype(float)
    return v / np.linalg.norm(v)


def probabilities(Q, params, kx=2, ky=2):
    h, J = _ising(Q / scale(Q, kx, ky))
    return np.array(circuit(params[0], params[1], h, J, _start(kx, ky)))


def train(problems, p=3, steps=60, seed=0, kx=2, ky=2):
    """Learn one set of angles on example problems; reuse them on new days."""
    rng = np.random.default_rng(seed)
    f, st = feasible(kx, ky), _start(kx, ky)
    data = []
    for Q in problems:
        q = Q / scale(Q, kx, ky)
        e = energies(q); e = (e - e[f].min()) / (e[f].max() - e[f].min())
        data.append((*_ising(q), e))
    def loss(t):
        return sum(pnp.sum(circuit(t[0], t[1], h, J, st) * e) for h, J, e in data) / len(data)
    t = pnp.array(np.stack([np.linspace(.2, .6, p), np.linspace(-.5, -.15, p)]) + rng.normal(0, .02, (2, p)), requires_grad=True)
    opt, hist = qml.AdamOptimizer(.06), []
    for _ in range(steps):
        t, c = opt.step_and_cost(loss, t); hist.append(float(c))
    return np.array(t), hist


# Angles learnt by research/run_experiments.py (depth 3)
ANGLES = np.array(__import__("json").loads((__import__("pathlib").Path(__file__).with_name("angles.json")).read_text())) \
    if __import__("pathlib").Path(__file__).with_name("angles.json").exists() else np.array([[.3, .45, .6], [-.5, -.35, -.2]])


def qaoa(Q, shots=32, seed=0, params=None, kx=2, ky=2):
    pr = probabilities(Q, ANGLES if params is None else params, kx, ky)
    pr = np.where(feasible(kx, ky), pr, 0); pr = pr / pr.sum()
    pick = np.random.default_rng(seed).choice(len(pr), size=shots, p=pr)
    e = energies(Q)
    return int(pick[np.argmin(e[pick])]), pr


def random_shots(Q, shots=32, seed=0, kx=2, ky=2):
    idx = np.flatnonzero(feasible(kx, ky))
    pick = np.random.default_rng(seed).choice(idx, size=shots)
    return int(pick[np.argmin(energies(Q)[pick])])


def exact(Q, kx=2, ky=2):
    return int(np.argmin(np.where(feasible(kx, ky), energies(Q), np.inf)))


def greedy(Q, kx=2, ky=2):
    """Add the cheapest next choice, seeing all interactions with choices already made."""
    b, left = np.zeros(2 * N), [kx, ky]
    while sum(left):
        best = None
        for i in range(2 * N):
            if b[i] or not left[i >= N]:
                continue
            t = b.copy(); t[i] = 1
            c = t @ Q @ t
            if best is None or c < best[0]:
                best = (c, i)
        b[best[1]] = 1; left[best[1] >= N] -= 1
    return index(b)


def independent(Q, kx=2, ky=2):
    """Each agent group picks for itself and ignores the others (diagonal terms only)."""
    d, b = np.diag(Q), np.zeros(2 * N)
    b[np.argsort(d[:N])[:kx]] = 1
    b[N + np.argsort(d[N:])[:ky]] = 1
    return index(b)


def index(b):
    return int("".join(str(int(v)) for v in b), 2)


def plan(i):
    b = BITS[i]
    return dict(carts=np.flatnonzero(b[:N]).tolist(), sensors=np.flatnonzero(b[N:]).tolist())
