"""Sample Edge-IoT device for DustOrbit AI.

Posts one PM10 / PM2.5 / CO / humidity reading every few seconds to the DustOrbit AI API.
The values are MADE UP (random numbers). Replace `read_sensors()` with code for your own
PM, CO and humidity sensors. Readings from low-cost sensors are a warning, never proof.

Examples:
    python edge/edge_agent.py                       # run until Ctrl+C
    python edge/edge_agent.py --count 3 --interval 1
    python edge/edge_agent.py --url http://localhost:8000/api/readings --device-id site-1-north
"""
import argparse, json, random, time, urllib.request
from datetime import datetime, timezone


def read_sensors(rng=random):
    """Synthetic reading. Replace with real sensor drivers."""
    pm10 = max(5, rng.gauss(90, 25))
    return dict(pm10=round(pm10, 1), pm25=round(pm10 / 4, 1), co_ppm=0.6, rh=55)


def send(url, body, timeout=10):
    req = urllib.request.Request(url, json.dumps(body).encode(), {"Content-Type": "application/json"})
    return urllib.request.urlopen(req, timeout=timeout).read().decode()


def main(argv=None):
    a = argparse.ArgumentParser(description="DustOrbit AI sample Edge-IoT device (synthetic readings).")
    a.add_argument("--url", default="http://localhost:8000/api/readings")
    a.add_argument("--device-id", default="site-1-south")
    a.add_argument("--interval", type=float, default=5.0, help="seconds between readings")
    a.add_argument("--count", type=int, default=0, help="number of readings to send; 0 means forever")
    a = a.parse_args(argv)
    n = 0
    while not a.count or n < a.count:
        body = dict(device_id=a.device_id, time=datetime.now(timezone.utc).isoformat(), **read_sensors())
        try:
            print(send(a.url, body), flush=True)
        except OSError as e:
            print("Not sent:", e, flush=True)
        n += 1
        if not a.count or n < a.count:
            time.sleep(a.interval)


if __name__ == "__main__":
    main()
