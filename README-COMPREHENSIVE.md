# ShopWave — Cloud-Native E-Commerce Platform

A production-grade, enterprise-ready e-commerce platform demonstrating real-world **DevOps**, **microservices architecture**, and **AWS cloud-native** practices. Built with **Node.js**, **Next.js**, **Terraform**, **Kubernetes (EKS)**, **Docker**, **ArgoCD**, and **Amazon Lex** for intelligent customer service.

**Live Demo**: [shopwave.io](https://shopwave.io) | **Documentation**: [docs/](./docs/) | **Issues**: [GitHub Issues](https://github.com/YOUR_ORG/shopwave/issues)

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│ 🌍 CloudFront (Global CDN) + Route53 (DNS)                      │
└────────────────────┬────────────────────────────────────────────┘
                     │
        ┌────────────▼────────────┐
        │ 🔐 Cognito (Auth)       │
        │ Identity Provider       │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────────────────────────┐
        │ 🌐 API Gateway                              │
        │ Request routing & throttling                │
        └────────────┬─────────────────────────────────┘
                     │
    ┌────────────────┼────────────────┐
    │                │                │
┌───▼────────┐  ┌───▼────────┐  ┌───▼────────┐
│ 📦 EKS/    │  │ 🔄 SQS/    │  │ ⚡ Lambda  │
│ Microsvcs  │  │ SNS Queues │  │ Functions │
└───┬────────┘  └────────────┘  └───────────┘
    │
┌───▼────────────────────────────────────────┐
│ 🗄️  Data Layer                             │
│ ├─ RDS (PostgreSQL) - Orders, Users      │
│ ├─ DynamoDB - Product catalog            │
│ ├─ ElastiCache (Redis) - Session cache   │
│ └─ S3 - Images, transcripts              │
└────────────────────┬──────────────────────┘
                     │
┌────────────────────▼──────────────────────┐
│ 💬 Amazon Lex + Connect                   │
│ AI-powered customer service & handoff    │
└───────────────────────────────────────────┘
```

---

## 🚀 Quick Start — Local Development (Phase 1)

### Prerequisites

- **Docker & Docker Compose** (v2.20+)
- **Node.js** (v20+)
- **Git**
- **Make** or a Unix shell

### 1. Clone & Setup

```bash
git clone https://github.com/YOUR_ORG/shopwave.git
cd shopwave

# Install root dependencies (monorepo workspaces)
npm install

# Copy environment files
cp apps/user-service/.env.example apps/user-service/.env
cp apps/product-service/.env.example apps/product-service/.env
cp apps/order-service/.env.example apps/order-service/.env
cp apps/notification-service/.env.example apps/notification-service/.env
```

### 2. Start All Services

```bash
# Start Docker Compose (Postgres, Redis, all microservices, frontend)
npm run dev

# ✅ Expected Output:
# postgres_1              | database system is ready to accept connections
# redis_1                 | Ready to accept connections
# user-service_1          | Listening on :3001
# product-service_1       | Listening on :3002
# order-service_1         | Listening on :3003
# notification-service_1  | Listening on :3004
# frontend_1              | ▲ Next.js running on http://localhost:3000
```

### 3. Verify Services

```bash
# Check health of all services
for port in 3001 3002 3003 3004; do
  echo "Service on :$port:"
  curl -s http://localhost:$port/health | jq .
done

# Open frontend
open http://localhost:3000
```

### 4. Test Core Flows

#### **Register & Login**
```bash
# Register
curl -X POST http://localhost:3001/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@shopwave.io",
    "password": "TestPass123!",
    "name": "Test User"
  }'

# Response includes JWT token
TOKEN="eyJhbGciOiJIUzI1NiIsInR..."

# Login  
curl -X POST http://localhost:3001/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@shopwave.io","password":"TestPass123!"}'
```

#### **Create an Order**
```bash
curl -X POST http://localhost:3003/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "items":[{"productId":"prod-1","quantity":1}],
    "total_amount":49.99
  }'
```

#### **Browse Products**
```bash
curl http://localhost:3002/api/products | jq .

# Filter by category
curl "http://localhost:3002/api/products?category=Audio" | jq .
```

---

## 📁 Project Structure

```
shopwave/
├── apps/                           # Microservices (monorepo)
│   ├── frontend/                   # Next.js 14 storefront
│   │   ├── src/
│   │   │   ├── app/               # Pages & layouts
│   │   │   ├── components/        # React components
│   │   │   ├── lib/               # API helpers, utilities
│   │   │   └── types/             # TypeScript definitions
│   │   └── Dockerfile
│   │
│   ├── user-service/               # User auth & profiles
│   │   ├── src/
│   │   │   ├── controllers/       # Business logic
│   │   │   ├── models/            # Data schemas
│   │   │   ├── routes/            # API routes
│   │   │   ├── middleware/        # Auth, error handlers
│   │   │   ├── db/                # Database connection
│   │   │   └── index.js           # Express app entry
│   │   ├── tests/
│   │   └── Dockerfile
│   │
│   ├── product-service/            # Product catalog (DynamoDB + Redis)
│   ├── order-service/              # Order management & state machine
│   └── notification-service/       # Email/SMS notifications + SQS consumer
│
├── infrastructure/
│   ├── terraform/                  # AWS Infrastructure as Code
│   │   ├── environments/
│   │   │   ├── dev/                # Development environment
│   │   │   ├── staging/            # Staging environment
│   │   │   └── prod/               # Production environment
│   │   └── modules/
│   │       ├── vpc/                # VPC + subnets + NAT
│   │       ├── rds/                # PostgreSQL Multi-AZ
│   │       ├── dynamodb/           # DynamoDB tables
│   │       ├── elasticache/        # Redis cluster
│   │       ├── cognito/            # User pool + app client
│   │       ├── api-gateway/        # API Gateway setup
│   │       ├── ecs/                # ECS Fargate services
│   │       ├── eks/                # EKS cluster + node groups
│   │       ├── iam/                # Roles, policies, service accounts
│   │       └── cloudfront/         # CDN + distribution
│   │
│   ├── sql/
│   │   └── init.sql                # Database migrations
│   │
│   └── k8s/                        # Kubernetes manifests
│       ├── deployments/            # K8s Deployments
│       ├── services/               # K8s Services
│       ├── configmaps/             # ConfigMaps
│       └── argocd/                 # ArgoCD Application CRDs
│
├── lex/                            # Amazon Lex v2 chatbot
│   ├── bot-definition.json         # Bot configuration
│   ├── intents/                    # 5 customer intents
│   │   ├── CheckOrderStatus.json
│   │   ├── TrackPackage.json
│   │   ├── InitiateReturn.json
│   │   ├── ProductQuestion.json
│   │   └── HumanHandoff.json
│   └── lambdas/                    # Fulfillment handlers
│       ├── order-fulfillment/      # Order intent handler
│       ├── product-fulfillment/    # Product intent handler
│       └── handoff/                # Human handoff handler
│
├── lambdas/                        # Serverless functions
│   ├── analytics-logger/           # Event-driven analytics
│   ├── image-processor/            # Image resizing (S3 trigger)
│   └── order-events/               # Order event processor
│
├── docs/                           # Documentation
│   ├── architecture.md
│   ├── deployment.md
│   ├── security.md
│   └── troubleshooting.md
│
├── docker-compose.yml              # Local dev orchestration
├── docker-compose.override.yml     # Local overrides (dev)
├── package.json                    # Workspace root
├── .github/
│   └── workflows/
│       └── build.yml               # CI/CD pipeline
└── README.md                       # This file
```

---

## 🔐 Authentication & Security

### Local Development (Phase 1-2)

Uses **JWT** with HS256 signing:

```javascript
// apps/user-service/src/middleware/auth.js
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "dev-key-change-in-prod";

export function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
}
```

### Production (Phase 3+)

Integrates **Amazon Cognito**:

```javascript
// src/middleware/auth.js (production variant)
import { CognitoJwtVerifier } from "aws-jwt-verify";

const verifier = CognitoJwtVerifier.create({
  userPoolId: process.env.COGNITO_USER_POOL_ID,
  clientId: process.env.COGNITO_CLIENT_ID,
});

export async function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  
  try {
    const decoded = await verifier.verify(token);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
}
```

---

## 🤖 Amazon Lex Chatbot

The ShopWave bot handles 5 customer service intents:

### Intent Flows

| Intent | User Utterance | Fulfillment | Response |
|--------|---|---|---|
| **CheckOrderStatus** | "Where is my order?" | Calls Order Service API | "Order #XYZ is shipped" |
| **TrackPackage** | "Track my package" | Looks up tracking number | "Expected delivery: tomorrow" |
| **InitiateReturn** | "I want to return this" | Creates return in Order Service | "Return label sent to email" |
| **ProductQuestion** | "Tell me about headphones" | Queries Product catalog | "Headphones available for $X" |
| **HumanHandoff** | "Connect me to agent" | Transfers to Amazon Connect | Transfers to human agent |

### Testing Lex Locally

Lex requires AWS Console (can't run locally):

```bash
# 1. Go to AWS Console → Amazon Lex
# 2. Create new V2 bot
# 3. Import from lex/bot-definition.json
# 4. Configure fulfillment Lambda ARNs
# 5. Build and test with sample utterances

# In production, the Next.js chat widget calls:
# POST /api/lex/messages with session attributes
```

---

## 🗄️ Database Setup

### Local PostgreSQL (Docker)

Automatically initialized via Docker Compose with `infrastructure/sql/init.sql`:

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- Orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  status VARCHAR(50) DEFAULT 'pending',
  total_amount DECIMAL(10,2) NOT NULL,
  items JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_users_email ON users(LOWER(email));
CREATE INDEX idx_orders_user_id ON orders(user_id);
```

### Manual Migration

```bash
# Connect to local PostgreSQL
docker compose exec postgres psql -U shopwave -d shopwave

# Or run SQL file
docker compose exec postgres psql -U shopwave -d shopwave -f /docker-entrypoint-initdb.d/01-init.sql
```

### Production (Terraform)

```bash
cd infrastructure/terraform/environments/prod

# Review Terraform plan
terraform plan -out=tfplan

# Apply infrastructure
terraform apply tfplan

# Terraform creates:
# ✓ RDS PostgreSQL (Multi-AZ, encrypted)
# ✓ DynamoDB tables
# ✓ ElastiCache (Redis)
# ✓ CloudWatch logs
```

---

## 🧪 Testing

### Run Tests

```bash
# All tests
npm run test

# Specific service
npm run test -w apps/user-service
npm run test -w apps/order-service

# With coverage
npm run test -- --coverage

# Watch mode
npm run test -- --watch
```

### Example Test

```javascript
// apps/user-service/tests/users.test.js
import request from "supertest";
import app from "../src/index.js";

describe("User Service", () => {
  test("POST /api/users/register should create a user and return JWT", async () => {
    const res = await request(app)
      .post("/api/users/register")
      .send({
        email: "newuser@shopwave.io",
        password: "SecurePass123!",
        name: "New User",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
    expect(res.body.data.email).toBe("newuser@shopwave.io");
  });

  test("POST /api/users/login should return JWT for valid credentials", async () => {
    const res = await request(app)
      .post("/api/users/login")
      .send({
        email: "newuser@shopwave.io",
        password: "SecurePass123!",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  test("GET /api/users/:id should require authentication", async () => {
    const res = await request(app)
      .get("/api/users/123")
      .set("Authorization", "Bearer invalid_token");

    expect(res.statusCode).toBe(401);
  });
});
```

---

## 🐳 Docker & Container Registry

### Build Docker Images

```bash
# Build locally
docker build -t shopwave/user-service:latest apps/user-service/
docker build -t shopwave/product-service:latest apps/product-service/

# Test locally
docker run -p 3001:3001 shopwave/user-service:latest

# Push to container registry
docker tag shopwave/user-service:latest ghcr.io/YOUR_ORG/shopwave/user-service:latest
docker push ghcr.io/YOUR_ORG/shopwave/user-service:latest
```

### Multi-Stage Build Pattern

All services follow this pattern for optimization:

```dockerfile
# Build stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

# Runtime stage
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup -S shopwave && adduser -S shopwave -G shopwave
COPY --from=builder /app/node_modules ./node_modules
COPY src ./src
COPY package.json ./
USER shopwave
EXPOSE 300X
HEALTHCHECK --interval=30s --timeout=10s CMD node healthcheck.js
CMD ["node", "src/index.js"]
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow (`.github/workflows/build.yml`)

Runs on every push to `main` or `develop`:

```yaml
jobs:
  test:        # Run Jest tests in parallel
  lint:        # ESLint + TypeScript checks
  security:    # Trivy vulnerability scan
  build:       # Build & push Docker images
  report:      # Summary to PR comments
```

### Workflow Stages

```
1. Test      ✓ Unit & integration tests
2. Lint      ✓ Code quality & type safety
3. Security  ✓ Dependency vulnerabilities (Trivy)
4. Build     ✓ Build Docker images
5. Push      ✓ Push to ghcr.io
6. Report    ✓ Comment on PR
```

### View Pipeline

```bash
# List recent runs
gh run list --workflow=build.yml

# View run details
gh run view <run-id> --log

# Trigger manually
gh workflow run build.yml
```

---

## 📊 Monitoring & Observability

### Local Development

```bash
# View logs from all services
docker compose logs -f

# View logs from single service
docker compose logs -f user-service

# Follow specific service with grep
docker compose logs -f | grep "order-service"
```

### Production (Phase 8)

Comprehensive monitoring stack:

- **Prometheus** — Metrics collection
- **Grafana** — Dashboards & alerting
- **CloudWatch** — AWS-native logs
- **X-Ray** — Distributed tracing
- **PagerDuty** — On-call alerts

---

## 🚀 Deployment Roadmap (8 Phases)

### Phase 1: Local Foundation ✅
- [x] Docker Compose setup
- [x] All microservices running locally
- [x] Database migrations
- [x] JWT authentication
- [x] CI/CD pipeline skeleton

### Phase 2: AWS Infrastructure 🔄
- [ ] Terraform VPC, subnets, NAT
- [ ] RDS PostgreSQL
- [ ] DynamoDB & ElastiCache
- [ ] ECR repositories

### Phase 3: Cognito & API Gateway
- [ ] Cognito User Pool setup
- [ ] API Gateway configuration
- [ ] JWT validation with Cognito

### Phase 4: All Microservices
- [ ] Complete Product, Order, Notification services
- [ ] SQS/SNS queues
- [ ] Inter-service communication

### Phase 5: EKS & ArgoCD
- [ ] EKS cluster provisioning
- [ ] K8s manifests & deployments
- [ ] ArgoCD GitOps setup

### Phase 6: Lambda & Data Layer
- [ ] Image processor Lambda
- [ ] Analytics logger
- [ ] RDS Multi-AZ setup
- [ ] DynamoDB tables

### Phase 7: CI/CD & DevSecOps
- [ ] Full GitHub Actions pipeline
- [ ] Trivy image scanning
- [ ] Snyk dependency scanning
- [ ] SonarQube quality gates

### Phase 8: Monitoring & Observability
- [ ] Prometheus setup
- [ ] Grafana dashboards
- [ ] X-Ray tracing
- [ ] CloudWatch monitoring
- [ ] PagerDuty alerts

---

## 🔗 API Reference

### User Service (Port 3001)

```
POST   /api/users/register         # Register new user
POST   /api/users/login            # Login & get JWT
POST   /api/users/validate         # Validate JWT token
GET    /api/users/:id              # Get user profile (auth required)
PUT    /api/users/:id              # Update profile (auth required)
DELETE /api/users/:id              # Delete account (auth required)
GET    /health                     # Health check
```

### Product Service (Port 3002)

```
GET    /api/products               # List all products
GET    /api/products/:id           # Get product details
POST   /api/products               # Create product (admin)
PUT    /api/products/:id           # Update product (admin)
DELETE /api/products/:id           # Delete product (admin)
GET    /health                     # Health check
```

### Order Service (Port 3003)

```
GET    /api/orders                 # List user orders (auth required)
GET    /api/orders/:id             # Get order details
POST   /api/orders                 # Create order (auth required)
PATCH  /api/orders/:id/status      # Update order status
DELETE /api/orders/:id             # Cancel order
GET    /health                     # Health check
```

### Notification Service (Port 3004)

```
GET    /health                     # Health check
(Events consumed via SQS)
```

---

## 🛣️ Troubleshooting

### Services Won't Start

```bash
# Check Docker status
docker ps -a

# View service logs
docker compose logs <service-name>

# Rebuild containers
docker compose down
docker compose build --no-cache
docker compose up
```

### Database Connection Errors

```bash
# Check PostgreSQL is running
docker compose ps | grep postgres

# Verify credentials in .env
cat apps/user-service/.env | grep DATABASE_URL

# Test connection
docker compose exec postgres psql -U shopwave -d shopwave
```

### JWT Token Expired

```bash
# Tokens expire in 24 hours (dev) or Cognito timeout
# To get new token, login again:
curl -X POST http://localhost:3001/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@shopwave.io","password":"yourpassword"}'
```

---

## 📞 Support & Community

- **Bug Reports**: [GitHub Issues](https://github.com/YOUR_ORG/shopwave/issues)
- **Feature Requests**: [GitHub Discussions](https://github.com/YOUR_ORG/shopwave/discussions)
- **Documentation**: [/docs](./docs/)
- **Email**: engineering@shopwave.io
- **Twitter**: [@shopwaveDevOps](https://twitter.com/shopwavedevops)

---

## 📝 License

MIT — See [LICENSE](./LICENSE) file

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feat/my-feature`)
3. Commit changes (`git commit -am 'Add feature'`)
4. Push branch (`git push origin feat/my-feature`)
5. Open Pull Request

---

**ShopWave** — Built with ❤️ for the DevOps and cloud-native communities.

**Status**: Phase 1 ✅ | Phases 2-8 🔄
