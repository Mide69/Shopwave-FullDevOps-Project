# ShopWave Phase 1 — Quick Reference Guide

## ⚡ 30-Second Start

```bash
npm install  && npm run dev
# 🎉 All services running at localhost:3000-3004 in seconds
```

## 🎯 Common Commands

```bash
# Start development
npm run dev

# Run tests
npm run test

# Lint code
npm run lint

# Stop services
docker compose down

# View logs
docker compose logs -f [service-name]

# Rebuild containers
docker compose build --no-cache
```

## 🧪 Quick Test Scenarios

### Scenario 1: Register & Login

```bash
# Terminal 1: Start services
npm run dev

# Terminal 2: Register
curl -X POST http://localhost:3001/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@shopwave.io","password":"Test123!","name":"Test"}'

# Copy the token from response
TOKEN="your_token_here"

# Login
curl -X POST http://localhost:3001/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@shopwave.io","password":"Test123!"}'
```

### Scenario 2: Create Order

```bash
curl -X POST http://localhost:3003/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "items":[{"productId":"prod-1","quantity":2}],
    "total_amount":99.98
  }'
```

### Scenario 3: Browse Products

```bash
curl http://localhost:3002/api/products | jq
curl "http://localhost:3002/api/products?category=Audio" | jq
```

## 📍 Service Endpoints

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | React storefront |
| User API | http://localhost:3001 | Auth & profiles |
| Product API | http://localhost:3002 | Product catalog |
| Order API | http://localhost:3003 | Order management |
| Notification API | http://localhost:3004 | Notifications |
| PostgreSQL | `localhost:5432` | Database |
| Redis | `localhost:6379` | Cache |

## 🔍 Monitoring Logs

```bash
# All services at once
docker compose logs -f

# Single service
docker compose logs -f user-service
docker compose logs -f order-service

# Real-time grep
docker compose logs -f | grep -i error
```

## 🧹 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000-3004 already in use | Kill process: `lsof -ti :3001 \| xargs kill -9` |
| Database won't connect | Ensure docker postgres is running: `docker compose ps` |
| JWT token invalid | Register/login again to get new token |
| Image build fails | Run: `docker compose build --no-cache` |
| Node modules issues | Delete `node_modules` and run `npm install` |

## 📊 Health Checks

```bash
# Quick health check script
for port in 3001 3002 3003 3004; do
  echo "=== Service :$port ===" 
  curl -s http://localhost:$port/health | jq .
done

# Expected: All return { "status": "ok", "service": "..." }
```

## 🚀 Next Steps

1. **Run Phase 1 locally** — Verify all services working
2. **Set up AWS account** — Prepare for Phase 2
3. **Study Terraform** — IaC patterns used in this project
4. **Review CI/CD** — GitHub Actions workflow in `.github/workflows/`
5. **Plan Phase 2** — AWS infrastructure (VPC, RDS, EKS)

## 📚 Key Files to Review

- `docker-compose.yml` — Service orchestration
- `apps/*/src/index.js` — microservice entry points
- `infrastructure/sql/init.sql` — Database schema
- `.github/workflows/build.yml` — CI/CD pipeline
- `README-COMPREHENSIVE.md` — Full documentation

## 💡 Pro Tips

- Use `jq` for pretty-printing JSON: `curl ... | jq`
- Set `TOKEN` env var to avoid retyping: `export TOKEN="..."`
- Use `-v` flag for verbose curl: `curl -v ...`
- Check `.env.example` files before running services
- Services wait for **healthchecks** before starting dependent services

## 🎓 Learning Resources

- [Docker Compose docs](https://docs.docker.com/compose/)
- [Express.js guide](https://expressjs.com/)
- [Next.js 14 docs](https://nextjs.org/)
- [PostgreSQL docs](https://www.postgresql.org/docs/)
- [AWS Lex documentation](https://docs.aws.amazon.com/lex/)
- [Terraform docs](https://www.terraform.io/docs/)

---

**Ready?** Run `npm run dev` and start building! 🚀
