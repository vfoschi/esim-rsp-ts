# eSIM RSP — SM-DP+ Server (TypeScript / NestJS)

TypeScript port and expansion of [oddjobs256/esim-rsp](https://github.com/oddjobs256/esim-rsp), implementing the GSMA **SGP.22 v3.1** Remote SIM Provisioning interfaces for consumer eSIM devices.

## Architecture

```
┌─────────────┐  ES2+  ┌──────────────┐  ES9+  ┌──────────────┐
│  Operator   │───────▶│  SM-DP+      │◀───────│  LPA (device)│
│  (MNO/MVNO) │        │  (this app)  │        │  iPhone/Android│
└─────────────┘        └──────┬───────┘        └──────────────┘
                               │
                        ┌──────▼───────┐
                        │  PostgreSQL  │
                        │  (profiles,  │
                        │   orders,    │
                        │  notifs)     │
                        └──────────────┘
```

### Interfaces implemented

| Interface | SGP.22 Section | Description |
|-----------|---------------|-------------|
| **ES2+** | §6 | Operator → SM-DP+: profile lifecycle (download order, confirm, cancel, notifications) |
| **ES9+** | §5 | LPA → SM-DP+: mutual authentication + Bound Profile Package delivery |

## Quick Start

```bash
# 1. Clone
git clone https://github.com/vfoschi/esim-rsp-ts.git
cd esim-rsp-ts

# 2. Configure
cp .env.example .env

# 3. Start DB + app
docker compose up -d

# 4. Swagger UI
open http://localhost:3000/api
```

### Local development (without Docker)

```bash
# Start only DB
docker compose up -d db

npm install
npm run start:dev
```

## API Endpoints

### ES2+ — Operator interface

| Method | Path | SGP.22 ref |
|--------|------|-----------|
| `POST` | `/es2plus/downloadOrder` | §6.3.2 |
| `POST` | `/es2plus/confirmOrder` | §6.3.3 |
| `POST` | `/es2plus/cancelOrder` | §6.3.4 |
| `POST` | `/es2plus/handleNotification` | §6.3.5 |
| `GET` | `/es2plus/orders` | — |

### ES9+ — LPA interface

| Method | Path | SGP.22 ref |
|--------|------|-----------|
| `POST` | `/gsma/rsp2/es9plus/initiateAuthentication` | §5.6.1 |
| `POST` | `/gsma/rsp2/es9plus/authenticateClient` | §5.6.3 |
| `POST` | `/gsma/rsp2/es9plus/getBoundProfilePackage` | §5.6.4 |

### Profiles

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/profiles` | Create/register a profile |
| `GET` | `/profiles` | List all profiles |
| `GET` | `/profiles/:iccid` | Get profile by ICCID |
| `DELETE` | `/profiles/:iccid` | Soft-delete profile |

## Profile Lifecycle (SGP.22)

```
AVAILABLE → [DownloadOrder] → AVAILABLE (with EID assigned)
          → [ConfirmOrder]  → DOWNLOADED
          → [GetBPP]        → DOWNLOADED
          → [Notification]  → INSTALLED → ENABLED / DISABLED
          → [CancelOrder]   → AVAILABLE (reverted)
          → [Delete]        → DELETED
```

## Tech Stack

- **NestJS** + TypeScript
- **TypeORM** + **PostgreSQL**
- **Swagger/OpenAPI** (auto-generated at `/api`)
- **Docker** + Docker Compose

## Production Notes

The ES9+ flow currently includes **stub placeholders** for:
- ECDSA signature verification (CERT.EUICC.ECDSA)
- Bound Profile Package (BPP) generation
- Server certificate / HSM integration

Replace these stubs with real PKI/HSM logic per GSMA SGP.22 §5.6 before production use.

## References

- [GSMA SGP.21 v3.1](https://www.gsma.com/esim/resources/sgp-21-v3-1/) — RSP Architecture
- [GSMA SGP.22 v3.1](https://www.gsma.com/esim/resources/sgp-22-v3-1/) — RSP Technical Specification
- Original Java scaffold: [oddjobs256/esim-rsp](https://github.com/oddjobs256/esim-rsp)

## License

MIT
