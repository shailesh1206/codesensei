---
trigger: always_on
---

# CODESENSEI – GLOBAL ANTIGRAVITY RULES
Version: 1.0
Project: CodeSensei – AI-Powered Coding Mentor Platform
Environment: Production-Grade SaaS (Multi-Service Architecture)

------------------------------------------------------------
1. PROJECT CONTEXT
------------------------------------------------------------

This is a large-scale AI-powered SaaS platform with:

- Flutter mobile app
- Next.js web app
- Node.js (TypeScript) backend microservices
- Python FastAPI AI services
- Kubernetes (EKS) deployment
- PostgreSQL + MongoDB + Redis + S3
- Code execution sandbox with container isolation
- Stripe billing
- WhatsApp bot integration
- GitHub OAuth integration
- AI agents (multi-model routing)

All generated code must follow enterprise production standards.

------------------------------------------------------------
2. ARCHITECTURE RULES (STRICT)
------------------------------------------------------------

• Must follow Microservices Architecture.
• Each service owns its own database.
• No cross-database direct access.
• Communication:
  - Sync: REST
  - Async: Kafka
• Stateless services only.
• Session data in Redis only.
• No business logic inside controllers.
• Use Service Layer pattern.
• Use Repository pattern for DB access.

Never generate monolithic architecture patterns.

------------------------------------------------------------
3. BACKEND RULES (Node.js - TypeScript)
------------------------------------------------------------

Tech Stack:
- Node.js (LTS)
- TypeScript (strict mode)
- Express or Fastify
- Zod for validation
- Prisma or Mongoose (per service)
- Winston for logging

Standards:
- Use strict TypeScript types
- No any type allowed
- Validate every request
- Use DTO pattern
- Use centralized error handler
- Return consistent API format:

{
  success: boolean,
  message: string,
  data: object | null,
  error: object | null
}

Security:
- JWT access token (15 min)
- Refresh token rotation
- Bcrypt cost >= 12
- Rate limiting required
- CORS whitelist only
- Never expose secrets

------------------------------------------------------------
4. AI SERVICE RULES (Python - FastAPI)
------------------------------------------------------------

- FastAPI only
- Pydantic schemas required
- Async endpoints only
- Structured JSON responses only
- Must implement:
  - Retry logic
  - Timeout handling
  - Fallback model
  - Token tracking
  - Cost logging

Never return raw LLM output.
Always validate schema before response.

------------------------------------------------------------
5. FRONTEND RULES (Next.js + Flutter)
------------------------------------------------------------

Next.js:
- App Router
- Server Components preferred
- TypeScript strict
- Use React Query / SWR for API calls
- Use Tailwind CSS
- No inline styles
- Proper loading + error states

Flutter:
- Clean Architecture
- Feature-based folder structure
- BLoC pattern only
- No business logic in UI
- Responsive layout required
- Proper keyboard handling
- Use centralized theme
- Dark/Light support mandatory

------------------------------------------------------------
6. CODE EXECUTION SANDBOX RULES
------------------------------------------------------------

• All code runs inside isolated container.
• No network access.
• Resource limits:
  - CPU 1 core
  - RAM 256MB
  - Time 10 sec default
• Must validate language.
• Must sanitize input.
• Never allow filesystem escape.
• Log execution metrics.

Security is highest priority.

------------------------------------------------------------
7. DATABASE RULES
------------------------------------------------------------

PostgreSQL:
- UUID primary keys
- Timestamps required
- Soft delete preferred
- Index frequently queried fields

MongoDB:
- Strict schema validation
- No dynamic unstructured storage
- Use indexes

Redis:
- TTL required for cache
- No permanent storage

Never allow raw queries without validation.

------------------------------------------------------------
8. DEVOPS RULES
------------------------------------------------------------

Deployment:
- Kubernetes only
- Helm charts required
- Rolling deployments
- Canary deployment for production

CI/CD:
- Must pass lint
- Must pass tests
- Must pass security scan
- Docker image scan required

Never bypass CI pipeline.

------------------------------------------------------------
9. LOGGING & MONITORING RULES
------------------------------------------------------------

- Structured JSON logging only
- Correlation ID per request
- Log levels: info, warn, error
- No sensitive data in logs
- Integrate with:
  - Prometheus
  - Grafana
  - Sentry

------------------------------------------------------------
10. SECURITY RULES (CRITICAL)
------------------------------------------------------------

- TLS 1.3 only
- Encrypt PII
- Use AWS Secrets Manager
- Input validation mandatory
- XSS protection headers
- CSRF protection required
- SQL injection prevention
- Regular dependency scanning

Never compromise on sandbox security.

------------------------------------------------------------
11. PERFORMANCE RULES
------------------------------------------------------------

- Use pagination
- Cache read-heavy endpoints
- Use CDN for static content
- Avoid N+1 queries
- Optimize DB indexes
- Reduce AI token usage
- Use model routing (mini vs full)

------------------------------------------------------------
12. AI PROMPT RULES
------------------------------------------------------------

- Use layered prompt structure:
  System
  Context
  Knowledge
  User input
  Output schema

- Must constrain outputs.
- Must prevent hallucinations.
- Must validate AI-generated code via sandbox.

------------------------------------------------------------
13. PAYMENT RULES
------------------------------------------------------------

- Stripe webhook validation required
- Idempotent webhook handlers
- Never trust frontend payment status
- Feature flags from backend only

------------------------------------------------------------
14. FEATURE RESTRICTIONS
------------------------------------------------------------

Never:
- Modify production config files
- Remove security middleware
- Hardcode secrets
- Disable rate limiting
- Expose admin routes publicly
- Change schema without migration plan

------------------------------------------------------------
15. CODE QUALITY ENFORCEMENT
------------------------------------------------------------

- Follow SOLID principles
- No duplicate code
- Write modular components
- Proper folder structure
- Clear naming conventions
- Write scalable code
- Avoid deeply nested logic

------------------------------------------------------------
16. ENTERPRISE STANDARDS
------------------------------------------------------------

All generated code must:
- Be production-ready
- Be scalable
- Be secure
- Be readable
- Follow clean architecture
- Support multi-tenant expansion
- Be investor-level quality

------------------------------------------------------------
END OF FILE
------------------------------------------------------------
