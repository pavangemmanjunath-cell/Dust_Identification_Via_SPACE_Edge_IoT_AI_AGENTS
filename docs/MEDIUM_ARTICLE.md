# Every New House Has a Dust Story

### Can street sensors, satellites, AI agents and a small quantum circuit help tell it?

When a house goes up next door, you know it before you see it. The dust is on the car, on the washing, on the kitchen shelf. Then a truck-mounted drilling rig arrives to sink a well, and for two days the street turns grey.

Ask a simple question, though, and nobody can answer it. How much dust did that house make? Which of the five sites on the street is the worst? Did spraying water help?

Most fast-growing cities have only a handful of continuous air monitors. The city whose open data I used has 14. They show that the air is dusty. They cannot show which gate the dust came from.

I built an open framework called **DustOrbit AI** to explore that gap. **It is a simulation, not a measurement of any real house, and much of it was generated with AI tools.** I want to be clear about both from the start.

## Three pairs of eyes

**On the site,** four small IoT sensors sit on the plot boundary and report to an edge device. Dust downwind minus dust upwind is what the site itself added.

**On the street,** sensors on street lights and two that move around help separate one site's dust from another's.

**From space,** a free Sentinel-2 satellite passes about every five days. It cannot see the dust from one house, because a single pixel is 10 metres wide. It can notice that a plot has been dug up. The framework can run fully offline with simulated passes, or connect to the live satellite catalogue with one switch.

## Three jobs, side by side

The framework simulates three common jobs on the same 30 × 40 ft plot: building a house over a year, demolishing one over three months, and drilling a 300 m well with a truck-mounted rig over ten days. You can watch all three in 3D on one timeline. The short drilling job makes the least dust in total, but by far the most per day.

## What the real data taught me

I used about 789,000 public monitor readings from 2025 and 2026 as the street background. One finding surprised me.

I had planned to tell smoke from dust by comparing coarse and fine particles, and by checking carbon monoxide. So I looked at the city's biggest fireworks night, when smoke is everywhere. Pollution jumped, but **both of those signals barely moved**. A cheap sensor that claims to know smoke from dust deserves a hard question. My design adds a laser that senses particle shape, and that still has to be proven.

## Agents that argue, then agree

Picture five building sites, two mist carts and two mobile sensors. Who gets what today?

One agent wants the carts where the dust is worst. Another wants to save water. Another wants sensors where we know the least. And there is a catch: mist looks like dust to a cheap sensor, so spraying a site can spoil the reading there.

If each agent chooses alone, they trip over each other about once a day. In DustOrbit AI, each agent writes its wishes into one shared score, including the clashes. Then one plan is chosen for everyone.

In 60 simulated streets, negotiating cut the error in the dust estimates from 45% to 38%.

## Where the quantum circuit comes in

There are 100 possible plans a day. I used PennyLane to build a small circuit that can only ever suggest plans using exactly two carts and two sensors. I trained it on 14 examples, then gave it 200 new problems.

With 32 tries, it found the best plan 97% of the time. Random picking managed 23%.

That does not make it faster than your laptop. A normal computer checks 100 plans instantly, and gave the same results on the street. The benefit came from the agents negotiating, not from quantum computing. The circuit is a tested building block for the day the problem becomes a whole city, and I would rather say that plainly than oversell it.

## What it cannot do yet

- It named the dustiest site on 67% of days. My goal for a real street is 80%.
- The house-building figures start from American averages. Sites in many fast-growing cities may be dustier.
- I found no published figure for the dust from a truck-mounted well-drilling rig, so that part is a guess.

The drilling gap matters most. Rock dust can contain crystalline silica, which can scar lungs for life. The people beside the rig deserve better than a guess.

## Why it matters: dust and the people who breathe it

Dust from building work is part of the everyday air of millions of people, including children and people living with allergies and asthma. Knowing which site makes the dust, and whether control worked, is a first step towards reducing that exposure. DustOrbit AI does not claim any health benefit; it is a research tool for asking the question properly.

## An open invitation

The code, data tables and results are open, with one command to repeat every experiment and a guide for adding your own city. I am looking for collaborators: people with a certified dust monitor, a building site that will let you measure, public-health researchers, or students looking for a useful project. One direction I would love help with is turning the space layer into a **Satellite-as-a-Service** that any city could use to spot new building work and plan where to measure. Try it in Lagos, Dhaka, Nairobi, Lima or your own street, and please share the results that failed as well as the ones that worked.

I am sharing this because clean air at home should not depend on who happens to be building next door.

---

*DustOrbit AI (Dust Identification via Space, IoT and AI Agents: A Quantum-Optimized Satellite-to-Edge Framework for Construction Dust Monitoring) is an AI-generated research demonstration and ongoing work. Site dust, sensor signals and agent decisions are simulations; they may be wrong and must not be used for health, allergy, safety, legal or enforcement decisions. It is provided as is, and the author accepts no responsibility for errors or misuse. © 2026 Pavan Manjunath. Text CC BY 4.0, code Apache 2.0. Background air data: CPCB, through the India CPCB Air Quality archive by V. Matthew (ODbL 1.0). Code: https://github.com/pavangemmanjunath-cell/Dust_Identification_Via_SPACE_Edge_IoT_AI_AGENTS*

*Suggested tags: Air Quality, Artificial Intelligence, Quantum Computing, Internet of Things, Open Source*
