# CLAUDE.md — ShopFlow Enterprise Platform

<!-- ============================================================
     EXERCISE 3: Fill this file in during the lab session.
     Use the summary pipeline prompts to generate each section.
     This file is your architectural source of truth.
     ============================================================ -->

## Global Architecture

ShopFlow is an event-driven B2B e-commerce platform.
Inter-service communication: ONLY via core/events/ event bus.
Services NEVER import directly from each other.
Database: PostgreSQL per service (service-owned data).

## Services

### services/orders  (Node.js 20 / Express)
[TODO — paste your summary from Exercise 3, Step 5 here]

### services/payments  (Node.js 20 / Express)
[TODO — paste your summary from Exercise 3, Step 5 here]

### services/gateway  (Node.js 20 / Express)
[TODO — paste your summary from Exercise 3, Step 5 here]

### services/inventory  (Python 3.11 / FastAPI)
[TODO — paste your summary from Exercise 3, Step 5 here]

### services/notifications  (Python 3.11 / FastAPI)
[TODO — paste your summary from Exercise 3, Step 5 here]

### services/analytics  (Python 3.11 / FastAPI)
[TODO — paste your summary from Exercise 3, Step 5 here]

### services/catalog  (Java 17 / Spring Boot)
[TODO — paste your summary from Exercise 3, Step 5 here]

### services/admin  (Java 17 / Spring Boot)
[TODO — paste your summary from Exercise 3, Step 5 here]

## Critical Architecture Rules

1. Services communicate via events ONLY — no direct imports
2. All user input validated via core/schemas/ before use
3. All DB access via repository pattern in service/repositories/
4. All auth via shared/auth/ — never roll your own

## Prompt Templates

<!-- Standard constraint prompt — use for every coding task -->
```
CONTEXT: CLAUDE.md loaded. ShopFlow event-driven e-commerce platform.
SCOPE: [exact file or directory path] ONLY
DO NOT TOUCH: [comma-separated list of out-of-scope paths]
TASK: [precise engineering task in one sentence]
LANGUAGE CONTEXT: [framework + version]
CONSTRAINT: [invariants that must hold]
OUTPUT: git diff format only. List files to be modified first. Do not auto-apply.
```
