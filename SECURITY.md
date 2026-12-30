# Security Policy

## Supported Versions

| Version | Supported |
|---|---|
| 0.3.x | Yes |
| < 0.3 | No |

DustOrbit AI is a research prototype. It is **not** hardened for internet exposure: `POST /api/readings` and `PUT /api/config/data-source` have no authentication, and readings are kept in memory. The launch scripts bind to `127.0.0.1` for this reason.

## Reporting a Vulnerability

**Do not disclose exploitable vulnerabilities in public issues.** Use GitHub Private Vulnerability Reporting: [Report a vulnerability](https://github.com/pavangemmanjunath-cell/Dust_Identification_Via_SPACE_Edge_IoT_AI_AGENTS/security/advisories/new). If it is not available, contact the maintainer through their GitHub profile and ask for a private channel.

## What to Include

- Affected version or commit
- Description of the vulnerability
- Steps to reproduce
- Impact
- Suggested mitigation, if any

## Response Expectations

This project is maintained by one person on a best-effort basis. Reports will be acknowledged and assessed as soon as practical; no fixed response time can be guaranteed.
