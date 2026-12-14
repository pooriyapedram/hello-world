# Architecture Blueprint

## Product boundary
A shared enterprise SaaS platform with strict tenant isolation. Each user belongs to exactly one organization. Organizations configure modules, hierarchy, roles, workflows, language, and authentication policy.

## Initial architecture
Begin with a modular monolith and explicit domain boundaries. Extract services only when measurable scaling or operational requirements justify it.

- Web: Next.js, React, TypeScript
- API: TypeScript backend (NestJS recommended)
- Database: PostgreSQL + Prisma
- Cache: Redis when needed
- Background jobs: queue abstraction; RabbitMQ only when justified
- Object storage: S3-compatible, tenant-scoped paths and policies
- Observability: OpenTelemetry-compatible traces, metrics, structured logs

## Non-negotiable tenant security
1. Resolve active tenant from authenticated server-side membership, never from a client-supplied tenant ID alone.
2. Enforce tenant scope in every repository/service query.
3. Use PostgreSQL Row-Level Security as defense in depth.
4. Automatically test cross-tenant read/write attempts.
5. Separate platform operations from organization business-data access.
6. Audit privileged actions and permission changes.

## Core domains
Identity and membership; tenant lifecycle; organization builder; RBAC/ABAC and scopes; configuration engine; approval workflows; audit; notifications; integrations; module registry.

## Twelve modules
HR and attendance; finance and accounting; budget and planning; sales and distribution; inventory; CRM and contact center; e-commerce; knowledge and documents; procurement; work and projects; workflow and correspondence; performance and surveys.

## Delivery sequence
M0: tenancy and security foundation. M1: identity and access control. M2: organization builder. Then deliver business modules incrementally.

## Current limitation
The initial commit is a UI prototype only. Authentication, authorization, tenant isolation, database persistence, and audit controls are not implemented yet.
