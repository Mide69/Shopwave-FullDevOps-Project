# ShopWave

A cloud-native e-commerce platform built on AWS — microservices, serverless, GitOps, and full observability.

```
Architecture:
  Frontend (Next.js 14) → API Gateway → EKS Microservices → RDS / DynamoDB
                                      ↘ Lambda Functions → S3 / SQS / SNS
  Amazon Lex v2 Bot → Fulfillment Lambdas → Order/Product Services
  ArgoCD GitOps → EKS Deployments
  Prometheus + Grafana + CloudWatch → Observability
```

## Quick Start

```bash
git clone https://github.com/your-org/shopwave.git
cd shopwave
cp .env.example .env
npm install
docker compose up
```

Services will be available at:
- Frontend:             http://localhost:3000
- User Service:         http://localhost:3001
- Product Service:      http://localhost:3002
- Order Service:        http://localhost:3003
- Notification Service: http://localhost:3004

## Environment Variables

| Variable | Description | Example |
|---|---|---|
| NODE_ENV | Runtime environment | development |
| AWS_REGION | AWS region | us-east-1 |
| DATABASE_URL | PostgreSQL connection string | postgres://shopwave:password@localhost:5432/shopwave |
| JWT_SECRET | JWT signing secret | your-jwt-secret |
| COGNITO_USER_POOL_ID | Cognito User Pool ID | us-east-1_XXXXXXXXX |
| COGNITO_CLIENT_ID | Cognito App Client ID | XXXXXXXXXXXXXXXXXXXXXXXXXX |
| DYNAMODB_TABLE_PRODUCTS | DynamoDB products table | shopwave-products |
| STRIPE_SECRET_KEY | Stripe secret key | sk_test_XXXX |
| SQS_ORDER_QUEUE_URL | SQS order queue URL | https://sqs.us-east-1.amazonaws.com/... |
| SES_FROM_EMAIL | SES sender email | noreply@shopwave.com |

## Infrastructure

```bash
cd infrastructure/terraform/environments/dev
terraform init
terraform plan
terraform apply
```

## CI/CD

- Push to `develop` → staging pipeline
- Push to `main` → production pipeline
- All pipelines run: test → Sonar → Snyk → Docker build → Trivy → ECR push → ArgoCD sync
