# Audit logging requirements

Record who/when/what/entity, action result, request/correlation id and relevant before/after values or immutable change reference for high-impact actions: auth/permissions, catalog changes, stock moves/adjustments/transfers/reservations, order edits/dispatch/delivery/returns, courier sync/reconciliation, journals/post/reversal, payroll and settings. Respect data minimization; redact credentials, tokens and unnecessary personal data.

Audit records are append-only to normal application roles, time ordered and protected from silent mutation/deletion. Separate operational logs from business audit history. Define retention, export, access controls and backup policy from BRD/privacy requirements. Audit write failure behavior for critical actions (normally fail transaction if required audit cannot be persisted). Do not log raw provider payloads into generic logs; store governed integration snapshots with restricted access.
