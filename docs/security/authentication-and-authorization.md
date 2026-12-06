# Authentication and authorization plan

Authentication is not implemented. Before selecting cookies/tokens, resolve clients, shared-hosting session persistence, login recovery, MFA, expiry/revocation and CSRF requirements. Use secure modern password hashing (for example Argon2id where deployment support permits; compare maintained options) and never return credentials or store plaintext secrets.

Authorization is enforced in Nest/backend use cases and repository scopes, not only in menus. Model customizable permissions, roles and per-employee/store grants; deny by default. Check resource-level access and store membership on every request, including nested IDs and reports. Audit privileged permission changes and manual journal/correction operations.

Protect sessions/tokens with rotation/revocation, secure cookie flags if cookies are selected, CSRF protections for cookie auth, strict CORS, rate limiting/brute-force controls, input validation and safe errors. Validate env at startup; separate secrets by environment. Use least-privileged DB/service accounts, TLS where supported and no secrets in logs. Add security tests for cross-store IDOR, role escalation and revoked access. Document accepted auth design in ADR before implementation.
