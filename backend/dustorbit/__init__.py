"""DustOrbit AI: Dust Identification via Space, IoT and AI Agents: A Quantum-Optimized Satellite-to-Edge Framework for Construction Dust Monitoring.

AI-generated research prototype, work in progress. Dust outputs are simulations, not measurements.

Main modules:
    simulation  day-by-day dust model for one site; register_use_case() adds new activities
    agents      six rule-based agents that run a five-site street
    quantum     agent-composed QUBO solved with QAOA (PennyLane, simulated) and classical baselines
    satellite   Sentinel-2 scene search and bare-soil index (space layer)
    config      local vs space data source, city data folder
    main        FastAPI application;  cli  command-line interface;  export  CSV extraction
"""
__version__ = "0.3.0"
