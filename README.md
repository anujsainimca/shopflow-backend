# ShopFlow — Enterprise E-Commerce Platform (Lab Repository)

**Session 7 Hands-On Lab — Claude Code Mastery: Week 4**

---

## Business Context

ShopFlow is a B2B e-commerce platform serving 400+ enterprise clients.
The codebase has grown over 6 years into a ~350,000-line polyglot monorepo
with 8 services written in Node.js 20, Python 3.11, and Java 17.

You are a senior engineer on Day 1. Your first task: implement a
**Bulk Order Retry** feature that automatically retries failed line items
with exponential backoff.

---

## Repository Structure

```
shopflow/
  services/
    ├── gateway/        Node.js 20  — API Gateway, auth, rate limiting
    ├── orders/         Node.js 20  — Order lifecycle, state machine
    ├── payments/       Node.js 20  — Stripe integration, invoicing
    ├── inventory/      Python 3.11 — Stock management, warehouse sync
    ├── notifications/  Python 3.11 — Email/SMS/webhook delivery
    ├── analytics/      Python 3.11 — BI pipeline, report generation
    ├── catalog/        Java 17     — Product catalogue, search
    └── admin/          Java 17     — Back-office, user management
  core/
    ├── models/         Shared domain models
    ├── events/         Event bus contracts (inter-service communication)
    └── errors/         Typed error classes
  shared/
    ├── auth/           JWT validation, permission schemas
    └── utils/          Logging, date helpers, retry logic
  infra/
    ├── docker/         Dockerfiles and compose configs
    └── terraform/      Cloud infrastructure as code
  tests/                E2E and contract tests
```

---

## Lab Exercises

Follow the Session 7 lab document in order:

| Exercise | Topic | Time |
|----------|-------|------|
| Exercise 1 | Naive prompting baseline | 15 min |
| Exercise 2 | Repo Chunking strategy | 15 min |
| Exercise 3 | Summary Pipelines + CLAUDE.md | 20 min |
| Exercise 4 | Constraint Prompts | 25 min |
| Exercise 5 | Polyglot cross-service task | 15 min |

---

## Getting Started

```bash
# Install Node.js service dependencies (orders, payments, gateway)
cd services/orders && npm install && cd ../..
cd services/payments && npm install && cd ../..
cd services/gateway && npm install && cd ../..

# Install Python service dependencies
pip install -r services/inventory/requirements.txt
pip install -r services/notifications/requirements.txt
pip install -r services/analytics/requirements.txt
```

## Architecture Rules

1. Services communicate via events ONLY — no direct imports between services
2. All inter-service events defined in core/events/
3. All DB access via repository pattern in each service's repositories/ directory
4. All auth handled by shared/auth/ — never implement auth in service code
5. Language boundaries are hard — Node.js services never call Python services directly

---

> **Note**: This is a lab repository. The code is representative but simplified.
> Real-world ShopFlow would have full test suites and CI/CD pipelines.
