# Chat Application API

A **NestJS-based chat API** built using a Turborepo monorepo structure, Prisma ORM, PostgreSQL, and Docker. The API supports real-time messaging via WebSockets, with structured database access through Prisma and fully containerized deployment.

## 🏗 Technology Stack

- **Backend:** NestJS
- **ORM:** Prisma
- **Database:** PostgreSQL
- **Monorepo:** Turborepo
- **Containerization:** Docker, Docker Compose
- **Real-time:** WebSockets
- **Package Manager:** PNPM

---

## 📁 Project Structure

```text
apps/
  api/                 # NestJS API app
    prisma/            # Prisma schema & migrations
    src/               # Source code
    dist/              # Compiled output
package.json
pnpm-lock.yaml
turbo.json
```

---

## ⚡ Features

- Real-time chat with WebSocket Gateway
- Prisma ORM for database access
- PostgreSQL database
- Fully Dockerized with multi-stage build
- Healthcheck endpoint (`/health`) for container monitoring
- Automated database migrations at container startup

---

## 🔧 Prerequisites

- Node.js v20+
- PNPM v8+
- Docker & Docker Compose
- PostgreSQL database

---

## 🏃 Local Setup

1. **Clone the repository:**

```bash
git clone <repository_url>
cd <repository_root>
```

2. **Install dependencies:**

```bash
pnpm install
```

3. **Create `.env` file in `apps/api/`:**

```env
DATABASE_URL=postgres://postgres:postgres@localhost:5432/chat
REDIS_URL=redis://localhost:6379
```

4. **Generate Prisma client:**

```bash
cd apps/api
pnpm dlx prisma generate --schema=prisma/schema.prisma
```

5. **Run migrations (for development):**

```bash
pnpm dlx prisma migrate dev --schema=prisma/schema.prisma
```

6. **Start the API:**

```bash
pnpm --filter api start
```

API will be available at `http://localhost:3000`.

---

## 🐳 Docker Setup

1. **Build and start containers:**

```bash
docker compose up --build
```

2. **Healthcheck:**

```yaml
healthcheck:
  test:
    [
      "CMD",
      "wget",
      "--no-verbose",
      "--tries=1",
      "--spider",
      "http://localhost:3000/health",
    ]
  interval: 30s
  timeout: 30s
  retries: 5
```

3. **Migrations inside Docker:**

Migrations are applied automatically at container startup:

```dockerfile
CMD ["sh", "-c", "npx prisma migrate deploy --schema=apps/api/prisma/schema.prisma && node ./apps/api/dist/main.js"]
```

---

## 📦 Prisma Commands

- **Generate client:**

```bash
npx prisma generate --schema=apps/api/prisma/schema.prisma
```

- **Run migrations (deploy to production DB):**

```bash
npx prisma migrate deploy --schema=apps/api/prisma/schema.prisma
```

- **Open Prisma Studio:**

```bash
npx prisma studio --schema=apps/api/prisma/schema.prisma
```

---

## 🔑 Environment Variables

| Variable       | Description                  | Example                                     |
| -------------- | ---------------------------- | ------------------------------------------- |
| `DATABASE_URL` | PostgreSQL connection string | `postgres://postgres:postgres@db:5432/chat` |
| `REDIS URL`    | REDIS URL                    | `redis://localhost:6379`                    |

---

## 🛠 Useful Scripts

- **Build API:**

```bash
pnpm --filter api build
```

- **Start API (development):**

```bash
pnpm --filter api start:dev
```

- **Run tests:**

```bash
pnpm --filter api test
```

- **Lint code:**

```bash
pnpm --filter api lint
```

---

## 📡 WebSockets

- WebSocket gateway listens on `ws://localhost:3000`
- Example event: `handleMessage`

---

## ⚡ Notes

- Ensure PostgreSQL is running before starting the API.
- In Docker, the API container waits for DB to be ready and applies migrations automatically.
- Healthcheck may fail temporarily if migrations take longer than the `timeout`.

---

## 📝 References

- [NestJS Docs](https://docs.nestjs.com/)
- [Prisma Docs](https://www.prisma.io/docs/)
- [Turborepo Docs](https://turborepo.org/docs)
- [Docker Docs](https://docs.docker.com/)
