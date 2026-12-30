import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

// Units are metres. North is -z, east is +x. Plot is 30 x 40 ft (9.1 x 12.2 m).
const HOME = [6.5, 12.5, 21.5], W = 7.4, D = 8.6, CZ = -1.2, FH = 3
export const DEVICES = {
  N: { name: 'Sensor north', at: [0, 1.9, -6.4] }, E: { name: 'Sensor east', at: [4.8, 1.9, 0] },
  S: { name: 'Sensor south', at: [0.6, 1.9, 6.4] }, W: { name: 'Sensor west', at: [-4.8, 1.9, 0] },
  edge: { name: 'Edge device + camera', at: [8.4, 5, 9.4] }, gun: { name: 'Dust gun', at: [-3, 2, 5] },
  light: { name: 'Street light sensor', at: [-9, 3.6, 8] }, wind: { name: 'Wind sensor', at: [4.7, 3.7, -6.3] },
}
const SENSORS = ['N', 'E', 'S', 'W']
const M = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o })

export function createScene(canvas, { onLabels, onVision } = {}) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true })
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2))
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap
  const S = new THREE.Scene()
  const sky = new THREE.Color('#cfe3ea'); S.background = sky; S.fog = new THREE.Fog(sky, 45, 110)
  const cam = new THREE.PerspectiveCamera(42, 1, .1, 200); cam.position.set(...HOME)
  const ctl = new OrbitControls(cam, canvas)
  ctl.target.set(0, 2.4, 0); ctl.enableDamping = true; ctl.maxPolarAngle = 1.5; ctl.minDistance = 6; ctl.maxDistance = 45
  canvas.style.touchAction = 'pan-y'
  S.add(new THREE.HemisphereLight('#ffffff', '#b98a6a', 1.7))
  const sun = new THREE.DirectionalLight('#fff1dc', 2.2); sun.position.set(14, 22, 10); sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, far: 60 }); S.add(sun)

  const box = (w, h, d, m, x = 0, y = 0, z = 0, p = S) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)
    b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; p.add(b); return b
  }
  const cyl = (a, b, h, m, x, y, z, p = S, n = 14) => {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, n), m)
    c.position.set(x, y, z); c.castShadow = true; p.add(c); return c
  }
  const mat = {
    soil: M('#a9532f'), land: M('#c98f6a'), road: M('#5b5a58'), conc: M('#a8a49c'), brick: M('#b4512f'),
    plaster: M('#cfc7b8'), paint: M('#f3d9a4'), glass: M('#3f5a66'), steel: M('#6c7177'), dark: M('#2b2b2b'),
    net: M('#1f7a4d', { transparent: true, opacity: .42, side: THREE.DoubleSide, depthWrite: false }),
    white: M('#f4f2ec'), yellow: M('#f0b323'), leaf: M('#3f7d3a'), blue: M('#2f7fb5'), rubble: M('#968c80'), pit: M('#6f3018'),
  }
  // Street
  box(120, .2, 120, mat.land, 0, -.25, 0); box(9.1, .12, 12.2, mat.soil, 0, -.08, 0)
  box(120, .06, 6, mat.road, 0, -.1, 10.6)
  for (let x = -40; x < 40; x += 4) box(1.6, .02, .12, mat.white, x, -.06, 10.6)
  for (const [x, w, h, c] of [[-11, 8, 6.4, '#d9b28c'], [13.2, 8, 6.4, '#b9c7bd'], [-21, 8, 9.2, '#c9a7a0'], [23.2, 8, 9.2, '#d8cda9']]) {
    const m = M(c); box(w, h, 9.5, m, x, h / 2 - .1, -2); box(w + .3, .3, 9.8, mat.white, x, h, -2)
    for (let y = 1.6; y < h - .5; y += 3) for (const o of [-2, 1.6]) box(1.3, 1.3, .1, mat.glass, x + o, y, 2.8)
    cyl(.7, .7, 1.2, mat.dark, x + 2, h + .7, -4)
  }
  for (const [x, z] of [[-15.6, 6], [16.4, 6.2], [6.6, 15.6], [-6, 16], [-18, 16], [19, 16]]) {
    cyl(.16, .22, 2.4, M('#6b4a33'), x, 1.1, z)
    const l = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 1), mat.leaf); l.position.set(x, 3.4, z); l.scale.y = 1.15; l.castShadow = true; S.add(l)
  }

  // House, one group per floor
  const pit = box(W + .6, .05, D + .6, mat.pit, 0, 0, CZ); pit.castShadow = false
  const heap = new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.5, 9), mat.soil); heap.position.set(2.9, .7, 5); heap.castShadow = true; S.add(heap)
  const footings = new THREE.Group(); S.add(footings)
  const XS = [-W / 2 + .2, 0, W / 2 - .2], ZS = [CZ - D / 2 + .2, CZ, CZ + D / 2 - .2]
  for (const x of XS) for (const z of ZS) box(.8, .5, .8, mat.conc, x, .15, z, footings)
  let house = null, floorsN = 0, F = [], net, scaff, tank
  function buildHouse(n) {
    if (house) { S.remove(house); house.traverse(o => o.geometry && o.geometry.dispose()) }
    house = new THREE.Group(); S.add(house); F = []; floorsN = n
    for (let f = 0; f < n; f++) {
      const g = new THREE.Group(); g.position.y = f * FH; house.add(g)
      const cols = XS.flatMap(x => ZS.map(z => box(.3, FH - .2, .3, mat.conc, x, FH / 2 - .1, z, g)))
      const slab = box(W + .4, .2, D + .4, mat.conc, 0, FH - .1, CZ, g)
      const hw = FH - .2, walls = [[W, .2, 0, CZ + D / 2 - .1], [W, .2, 0, CZ - D / 2 + .1], [.2, D, W / 2 - .1, CZ], [.2, D, -W / 2 + .1, CZ]]
        .map(([w, d, x, z]) => box(w, hw, d, mat.brick, x, hw / 2, z, g))
      const wins = []
      for (const x of [-2, 2]) for (const z of [CZ + D / 2 - .02, CZ - D / 2 + .02])
        wins.push(box(f === 0 && x > 0 && z > 0 ? 1.1 : 1.6, f === 0 && x > 0 && z > 0 ? 2.1 : 1.2, .1, f === 0 && x > 0 && z > 0 ? M('#6b3f22') : mat.glass, x, f === 0 && x > 0 && z > 0 ? 1.05 : 1.5, z, g))
      for (const z of [CZ - 2.2, CZ + 2.2]) for (const s of [-1, 1]) wins.push(box(.1, 1.2, 1.6, mat.glass, s * (W / 2 - .02), 1.5, z, g))
      F.push({ g, cols, slab, walls, wins, hw })
    }
    tank = cyl(.7, .7, 1.2, mat.dark, -2, n * FH + .6, -4, house)
    scaff = new THREE.Group(); house.add(scaff)
    const H = n * FH + .8, X = W / 2 + .5, z0 = CZ - D / 2 - .5, z1 = CZ + D / 2 + .5
    for (const x of [-X, -X / 2, 0, X / 2, X]) for (const z of [z0, z1]) cyl(.05, .05, H, mat.steel, x, H / 2, z, scaff, 6)
    for (let y = 1.5; y < H; y += 1.5) for (const z of [z0, z1]) box(2 * X, .05, .05, mat.steel, 0, y, z, scaff)
    net = new THREE.Group(); house.add(net)
    for (const [w, d, x, z] of [[2 * X, 0, 0, z0], [2 * X, 0, 0, z1], [0, z1 - z0, X, CZ], [0, z1 - z0, -X, CZ]]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(w || d, 1), mat.net); if (!w) p.rotation.y = Math.PI / 2
      p.position.set(x, .5, z); net.add(p)
    }
  }
  // Rubble, excavator, truck
  const rubble = new THREE.Group(); S.add(rubble)
  let r = 5; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 70; i++) {
    const s = .3 + rnd() * .8, a = rnd() * 6.28, q = Math.sqrt(rnd()) * 3.6
    const b = box(s, s * .6, s * .8, i % 3 ? mat.rubble : mat.brick, Math.cos(a) * q, Math.max(.15, (1 - q / 3.6) * 1.5 * rnd() + .2), CZ + Math.sin(a) * q * 1.1, rubble)
    b.rotation.set(rnd() * 2, rnd() * 3, rnd())
  }
  const dig = new THREE.Group(); S.add(dig); dig.position.set(2.2, 0, 4.9); dig.rotation.y = 1.9
  for (const z of [-.6, .6]) box(2.2, .5, .4, mat.dark, 0, .25, z, dig)
  box(1.6, .8, 1.2, mat.yellow, -.1, .95, 0, dig); box(.7, .9, .6, mat.glass, .3, 1.75, .25, dig)
  const arm = new THREE.Group(); arm.position.set(.6, 1.2, -.2); dig.add(arm)
  const a1 = box(2.6, .22, .22, mat.yellow, 1.1, .75, 0, arm); a1.rotation.z = .6
  const a2 = box(1.7, .18, .18, mat.yellow, 2.6, .8, 0, arm); a2.rotation.z = -1.0; box(.5, .5, .6, mat.dark, 3.05, .05, 0, arm)
  const truck = new THREE.Group(); S.add(truck); truck.position.set(3.4, 0, 9)
  box(3.4, 1.2, 1.8, mat.blue, -.6, 1.2, 0, truck); box(1.2, 1.5, 1.8, mat.white, 1.9, 1.2, 0, truck); box(3, .3, 1.5, mat.rubble, -.6, 1.85, 0, truck)
  for (const x of [-1.6, 0, 1.9]) for (const z of [-.9, .9]) { const w = cyl(.42, .42, .25, mat.dark, x, .4, z, truck); w.rotation.x = Math.PI / 2 }

  // Borewell rig: mast, turning drill pipe, compressor and a pit for cuttings
  const rig = new THREE.Group(); S.add(rig); rig.position.set(1, 0, -1)
  box(6.4, .35, 2.1, mat.dark, 2.6, 1, 0, rig); box(1.7, 1.7, 2, mat.yellow, 5, 1.9, 0, rig); box(2.4, 1.3, 1.7, mat.blue, 2.4, 1.85, 0, rig)
  for (const x of [.6, 3.4, 5]) for (const z of [-1, 1]) { const w = cyl(.48, .48, .3, mat.dark, x, .48, z, rig); w.rotation.x = Math.PI / 2 }
  for (const x of [-.35, .35]) for (const z of [-.35, .35]) box(.09, 9, .09, mat.yellow, x - .3, 5, z, rig)
  for (let y = 1.2; y < 9.4; y += .9) box(.8, .06, .8, mat.yellow, -.3, y, 0, rig)
  const pipe = cyl(.1, .1, 8, mat.steel, -.3, 4, 0, rig, 6), motor = box(.6, .5, .6, mat.blue, -.3, 8, 0, rig)
  const collar = cyl(.5, .5, .25, mat.steel, -.3, .12, 0, rig, 18)
  const cuttings = new THREE.Mesh(new THREE.ConeGeometry(1.7, 1.3, 10), mat.rubble); cuttings.position.set(-2.4, .6, 1.6); cuttings.castShadow = true; S.add(cuttings)
  const tankPipe = box(.12, .12, 5, mat.blue, -.3, .1, 2.8, rig)
  let drill = 0

  // Devices
  const led = {}
  for (const k of SENSORS) {
    const [x, y, z] = DEVICES[k].at
    cyl(.05, .05, y, mat.steel, x, y / 2, z); box(.42, .5, .3, mat.white, x, y, z)
    led[k] = new THREE.MeshBasicMaterial({ color: '#1f7a4d' }); box(.44, .12, .32, led[k], x, y + .1, z)
  }
  { const [x, y, z] = DEVICES.edge.at
    cyl(.09, .12, y, mat.steel, x, y / 2, z); box(.8, 1, .4, mat.dark, x, 2.2, z)
    box(.6, .06, .05, new THREE.MeshBasicMaterial({ color: '#6fd3ff' }), x, 2.5, z + .21)
    const c = box(.7, .35, .35, mat.white, x - .1, y, z - .1); c.lookAt(0, 2.5, CZ); cyl(.02, .02, .9, mat.dark, x + .3, 3.1, z)
    const p = box(1.1, .05, .8, mat.blue, x, y + .6, z); p.rotation.x = .4 }
  { const [x, , z] = DEVICES.light.at
    cyl(.09, .13, 6.6, mat.steel, x, 3.3, z); box(1.8, .1, .16, mat.steel, x + .8, 6.6, z); box(.8, .1, .3, mat.white, x + 1.6, 6.52, z); box(.4, .5, .3, mat.white, x, 3.6, z + .2) }
  cyl(.04, .04, 3.6, mat.steel, 4.7, 1.8, -6.3)
  const vane = new THREE.Group(); vane.position.set(4.7, 3.7, -6.3); S.add(vane)
  box(.05, .05, 1.1, mat.dark, 0, 0, 0, vane); box(.04, .35, .3, mat.yellow, 0, 0, .5, vane)
  const gun = new THREE.Group(); gun.position.set(-3, 0, 5); S.add(gun)
  box(1.3, .8, .9, mat.blue, 0, .7, 0, gun); for (const x of [-.45, .45]) for (const z of [-.45, .45]) { const w = cyl(.22, .22, .12, mat.dark, x, .22, z, gun); w.rotation.x = Math.PI / 2 }
  const head = new THREE.Group(); head.position.set(0, 1.5, 0); gun.add(head)
  const bar = cyl(.42, .3, 1.3, mat.yellow, 0, .1, -.3, head, 20); bar.rotation.x = -Math.PI / 2 + .45

  // Data links from sensors to the edge device
  const pulses = []
  for (const k of [...SENSORS, 'light', 'wind']) {
    const a = new THREE.Vector3(...DEVICES[k].at), b = new THREE.Vector3(8.4, 2.6, 9.4)
    const mid = a.clone().lerp(b, .5); mid.y += 2.6
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b)
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(30)), new THREE.LineDashedMaterial({ color: '#2f7fb5', dashSize: .25, gapSize: .2, transparent: true, opacity: .55 }))
    l.computeLineDistances(); S.add(l)
    const p = new THREE.Mesh(new THREE.SphereGeometry(.1, 8, 6), new THREE.MeshBasicMaterial({ color: '#2f7fb5' })); S.add(p); pulses.push({ p, curve, l })
  }
  const satObj = new THREE.Group(); S.add(satObj)
  box(.8, .8, 1.1, mat.yellow, 0, 0, 0, satObj); for (const x of [-1.6, 1.6]) box(2, .05, .9, mat.blue, x, 0, 0, satObj)
  const beam = new THREE.Mesh(new THREE.ConeGeometry(6, 17, 4, 1, true), new THREE.MeshBasicMaterial({ color: '#f0b323', transparent: true, opacity: .12, side: THREE.DoubleSide, depthWrite: false }))
  beam.position.y = -8.5; beam.rotation.y = Math.PI / 4; satObj.add(beam); satObj.traverse(o => o.castShadow = false)

  // Particles
  const c = document.createElement('canvas'); c.width = c.height = 64
  const x2 = c.getContext('2d'), gr = x2.createRadialGradient(32, 32, 2, 32, 32, 32)
  gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x2.fillStyle = gr; x2.fillRect(0, 0, 64, 64)
  const tex = new THREE.CanvasTexture(c)
  const cloud = (n, color, size, op) => {
    const g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3).fill(-50)
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const m = new THREE.Points(g, new THREE.PointsMaterial({ map: tex, color, size, transparent: true, opacity: op, depthWrite: false }))
    m.frustumCulled = false; S.add(m)
    return { m, pos, n, v: new Float32Array(n * 3), life: new Float32Array(n), g }
  }
  const dust = cloud(700, '#c08a5e', 1.5, .34), mist = cloud(420, '#ffffff', .7, .5)

  let st = null, src = new THREE.Vector3(0, .5, CZ), wind = new THREE.Vector3(), level = 0, mistOn = false
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches

  function setFloor(f, sf, wf, skin, win) {
    const o = F[f], c1 = Math.min(1, sf / .7), vis = sf > 0
    o.g.visible = vis; if (!vis) return
    o.cols.forEach(q => { q.scale.y = Math.max(.02, c1); q.position.y = (FH / 2 - .1) * c1 })
    o.slab.visible = sf > .7
    o.walls.forEach(q => { q.visible = wf > .02; q.scale.y = Math.max(.02, wf); q.position.y = o.hw / 2 * wf; q.material = skin })
    o.wins.forEach(q => q.visible = win && wf > .95)
  }
  function update(s) {     // s: stage key, p, floors, hour level, mist, wind, dir, pm, bg, sat
    if (s.floors !== floorsN) buildHouse(s.floors)
    st = s; const n = s.floors, p = s.p, k = s.key, cl = v => Math.min(1, Math.max(0, v))
    let sf = 0, wf = 0, skin = mat.brick, win = false, foot = 0, pd = 0, rub = 0, hp = 0, scaf = false, nt = 0
    if (s.mode === 'build') {
      const o = ['excavate', 'foundation', 'structure', 'brick', 'plaster', 'tiles', 'finish', 'done'].indexOf(k)
      pd = o === 0 ? p : o === 1 ? 1 - p * .5 : 0; hp = o === 0 ? p : o === 1 ? 1 - p : 0
      foot = o === 1 ? p : +(o === 2 && p < .3)
      sf = o === 2 ? n * p : o > 2 ? n : 0; wf = o === 3 ? n * p : o > 3 ? n : 0
      skin = o < 4 ? mat.brick : o < 6 ? mat.plaster : mat.paint; win = o > 5 || (o === 5 && p > .5)
      if (o === 4) skin = null
      if (o === 6 && p < .5) skin = mat.plaster
      scaf = o >= 2 && o <= 4 || (o === 6 && p < .8); nt = o >= 2 && o <= 5 ? (o === 2 ? Math.max(.4, p) : 1) : 0
    } else if (s.mode === 'demolish') {
      const o = ['prepare', 'strip', 'break', 'footing', 'load', 'clear'].indexOf(k)
      sf = wf = o < 2 ? n : o === 2 ? n * (1 - p) : 0; skin = mat.paint; win = o === 0 || (o === 1 && p < .5)
      foot = o < 3 ? 0 : o === 3 ? 1 - p : 0; rub = o === 2 ? p : o === 3 ? 1 : o === 4 ? 1 - p : 0
      nt = o === 0 ? p : o === 1 ? 1 : o === 2 ? 1 - p * .7 : 0; pd = o === 3 ? .4 : o === 5 ? .2 * (1 - p) : 0
    }
    const bore = s.mode === 'borewell', bo = ['setup', 'soil', 'rock', 'flush', 'casing', 'tidy'].indexOf(k)
    rig.visible = bore && bo < 5; collar.visible = bore; cuttings.visible = bore && bo > 0
    drill = bore && (bo === 1 || bo === 2) ? 1 : 0; tankPipe.visible = !!s.wet
    cuttings.scale.setScalar(bo === 5 ? Math.max(.1, 1 - p) : Math.min(1, .3 + bo * .2)); cuttings.position.y = .65 * cuttings.scale.y
    for (let f = 0; f < n; f++) setFloor(f, cl(sf - f), cl(wf - f), skin || (s.p * n > f + .5 ? mat.plaster : mat.brick), win)
    tank.visible = ['finish', 'done', 'prepare'].includes(k)
    pit.visible = pd > .02; pit.position.y = .02; pit.scale.set(.4 + .6 * pd, 1, .4 + .6 * pd)
    heap.visible = hp > .05; heap.scale.setScalar(Math.max(.05, hp)); heap.position.y = .75 * hp - .05
    footings.visible = foot > .02; footings.children.forEach((q, i) => q.visible = i / 9 < foot)
    rubble.visible = rub > .02; rubble.scale.set(1, Math.max(.05, rub), 1); rubble.children.forEach((q, i) => q.visible = i / 70 < rub)
    scaff.visible = scaf; net.visible = nt > .02
    net.children.forEach(q => { const h = nt * (n * FH + .8); q.scale.y = h; q.position.y = h / 2 })
    dig.visible = k === 'excavate' || ['break', 'footing', 'load'].includes(k)
    truck.visible = k === 'load' || k === 'excavate' || k === 'clear' || k === 'tidy'
    src.set(0, s.mode === 'build' ? (sf ? Math.max(.6, (wf > 0 && wf < n ? wf : sf) * FH * .7) : .4) : Math.max(.5, sf * FH), sf ? CZ + 1 : 1.5)
    if (bore) src.set(bo === 5 ? -2.4 : .7, .6, bo === 5 ? 1.6 : -1)
    const a = s.dir * Math.PI / 180; wind.set(-Math.sin(a), 0, Math.cos(a)).multiplyScalar(s.wind)
    vane.rotation.y = Math.atan2(wind.x, wind.z)
    level = Math.min(1, s.level / 60) * (s.wet ? .5 : 1); mistOn = s.mist
    for (const q of SENSORS) led[q].color.set(s.pm[q] > 100 ? '#d3341f' : s.pm[q] > 80 ? '#f0b323' : '#1f9a5d')
    satObj.visible = !!s.sat
  }
  function step(P, dt, on, spawn, drag, grav) {
    for (let i = 0; i < P.n; i++) {
      const j = i * 3
      if (P.life[i] > 0) {
        P.life[i] -= dt
        for (let q = 0; q < 3; q++) { const w = [wind.x, 0, wind.z][q]; P.v[j + q] += (w * .55 - P.v[j + q]) * drag * dt; if (q === 1) P.v[j + 1] += grav * dt; P.pos[j + q] += P.v[j + q] * dt }
        if (P.pos[j + 1] < 0) P.life[i] = 0
      }
      if (P.life[i] <= 0) { if (Math.random() < on * dt * 1.6) spawn(i, j); else P.pos[j + 1] = -50 }
    }
    P.g.attributes.position.needsUpdate = true
  }
  const J = s => (Math.random() - .5) * s
  const spawnDust = (i, j) => { dust.pos.set([src.x + J(5), src.y + J(.8), src.z + J(4.5)], j); dust.v.set([J(1.2), .5 + Math.random() * 1.1, J(1.2)], j); dust.life[i] = 2 + Math.random() * 3 }
  const spawnMist = (i, j) => {
    const a = head.rotation.y; mist.pos.set([-3 - Math.sin(a) * .8, 2.1, 5 - Math.cos(a) * .8], j)
    mist.v.set([-Math.sin(a) * 9 + J(2), 4.6 + J(1.6), -Math.cos(a) * 9 + J(2)], j); mist.life[i] = 1 + Math.random() * .9
  }
  function tick(dt, t) {
    step(dust, dt, level, spawnDust, .8, -.12); step(mist, dt, +mistOn, spawnMist, 1.2, -5)
    if (!RM) {
      head.rotation.y = -.25 + Math.sin(t * .7) * .45
      if (drill) { pipe.rotation.y = t * 5; pipe.position.y = 5 - (t * .5 % 2); motor.position.y = pipe.position.y + 4 }
      if (dig.visible) arm.rotation.z = Math.sin(t * 1.3) * .18
      pulses.forEach((q, i) => q.p.position.copy(q.curve.getPoint((t * .35 + i * .17) % 1)))
    }
    const v = RM ? 0 : ((t * 2.2) % 40) - 20; satObj.position.set(v, 17, -v * .3)
  }

  // Edge camera: subtract a clean frame from the live frame, as a fixed site camera would
  const VW = 160, VH = 110, eye = new THREE.PerspectiveCamera(62, VW / VH, .1, 100)
  eye.position.set(7.7, 5, 8.6); eye.lookAt(0, 3, CZ)
  const rt = new THREE.WebGLRenderTarget(VW, VH); rt.texture.colorSpace = THREE.SRGBColorSpace
  const A = new Uint8Array(VW * VH * 4), B = new Uint8Array(VW * VH * 4)
  function vision() {
    const hid = [mist.m, dust.m, satObj, ...pulses.flatMap(q => [q.p, q.l])], was = hid.map(o => o.visible)
    pulses.forEach(q => { q.p.visible = q.l.visible = false }); satObj.visible = false
    const shot = buf => { R.setRenderTarget(rt); R.render(S, eye); R.readRenderTargetPixels(rt, 0, 0, VW, VH, buf) }
    shot(A); dust.m.visible = mist.m.visible = false; shot(B)
    hid.forEach((o, i) => o.visible = was[i]); R.setRenderTarget(null)
    const live = new ImageData(VW, VH), map = new ImageData(VW, VH); let hit = 0
    for (let y = 0; y < VH; y++) for (let x = 0; x < VW; x++) {
      const s = ((VH - 1 - y) * VW + x) * 4, d = (y * VW + x) * 4
      const diff = Math.abs(A[s] - B[s]) + Math.abs(A[s + 1] - B[s + 1]) + Math.abs(A[s + 2] - B[s + 2])
      for (let q = 0; q < 3; q++) live.data[d + q] = A[s + q]
      const h = Math.min(1, diff / 130); if (diff > 14) hit++
      const g = (B[s] + B[s + 1] + B[s + 2]) / 3 * .35
      const col = h < .06 ? [g, g, g] : h < .3 ? [40, 90 + h * 300, 150] : h < .6 ? [240, 179, 35] : [226, 60, 32]
      map.data.set([...col, 255], d); live.data[d + 3] = 255
    }
    onVision(live, map, hit / (VW * VH))
  }

  let W0 = 0, H0 = 0, run = true, last = performance.now(), lastV = 0, id
  const P = new THREE.Vector3()
  function frame(now) {
    id = requestAnimationFrame(frame)
    if (!run || !st) { last = now; return }
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w) return
    if (w !== W0 || h !== H0) { W0 = w; H0 = h; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < 520 ? 54 : 42; cam.updateProjectionMatrix() }
    const dt = Math.min(.05, (now - last) / 1000); last = now
    tick(dt, now / 1000); ctl.update()
    if (onVision && now - lastV > 450) { lastV = now; vision() }
    R.render(S, cam)
    if (!onLabels) return
    const out = {}
    for (const k in DEVICES) { P.set(...DEVICES[k].at); P.y += .5; P.project(cam); out[k] = [(P.x + 1) / 2 * w, (1 - P.y) / 2 * h, P.z < 1] }
    onLabels(out)
  }
  const io = new IntersectionObserver(e => { run = e[0].isIntersecting }); io.observe(canvas)
  id = requestAnimationFrame(frame)
  return {
    update,
    zoom: f => { cam.position.sub(ctl.target).multiplyScalar(f).clampLength(6, 45).add(ctl.target) },
    look: k => { const d = k && DEVICES[k].at; if (!d) { cam.position.set(...HOME); ctl.target.set(0, 2.4, 0); return } ctl.target.set(...d); cam.position.set(d[0] + 4.5, d[1] + 3, d[2] + 6.5) },
    dispose: () => { cancelAnimationFrame(id); io.disconnect(); ctl.dispose(); rt.dispose(); R.dispose(); R.forceContextLoss() },
  }
}
