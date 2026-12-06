# Employee, account and permission domain model

Source: preserved BRD §13, with confirmed user decision that permissions are customizable, accounts individual, access store-scoped, and manual journals restricted to authorized Admin/Accountant users.

## Identity facts
- **Employee profile** stores employment/personnel facts: employee ID, name/contact/address, joining/end date, assigned store(s), position/department, employment status, salary-related protected details, emergency contact and notes as approved. Former employees remain as historical actors.
- **User account** is a unique login identity linked to an employee profile. Each system-using employee has an individual account; shared accounts are prohibited. An employee without a login may still appear in operational references where approved.
- Account disablement/employee departure blocks future authentication but does not delete identity or change attribution in orders, stock movements, expenses, transfers or journals.

## Authorization dimensions
A backend decision combines at least:
1. authenticated actor/account state;
2. action permission (e.g. order.create, inventory.receive, transfer.approve, courier.payment.fetch, finance.manual-journal.create);
3. resource/record relationship and business state;
4. store scope (assigned store(s), explicit multi-store scope or business-wide permission); and
5. high-risk restrictions/segregation policy where established.

Check every API operation and nested/resource identifier. Store filtering must be applied before record disclosure, not just on UI. The user may see both store availability if granted but may allocate an order to only one store. Report/export access also obeys the same scope. Default deny; no UI-only security.

## Roles and grants
BRD examples include Salesperson, Store Manager, Inventory Manager/Staff, Purchase Manager, Courier Operations Staff, Accountant, Business Manager and Administrator. Treat these as illustrative role bundles, not fixed authority. Management can customize permissions. Some employees may work across both stores; model multiple scoped assignments rather than a single hard-coded store field as the only grant. Record who granted/revoked role and scope, when, and reason.

Confirmed special control: manual journal entries can be created only by users authorized as Admin or Accountant under the application permission policy. Exact permission codes and whether both roles need additional explicit grant are open; backend policy must enforce the approved matrix.

## Activity/audit model
Record actor, operation, affected entity, event time, correlation/idempotency source and reason/change evidence for important actions listed in BRD §13.5 and `docs/security/audit-logging.md`. Do not record secrets/passwords/tokens. Audit history is distinct from general application logs and retained according to approved policy.

## Employee lifecycle
Create/update profile with restricted PII access -> assign one or more stores/role grants -> provision individual account only when needed -> change permissions with audit -> disable account on exit -> retain profile and historical actor links. Attendance, leave, salary, advances/deductions and salary payments are separate controlled records. Exact attendance corrections, leave entitlements, payroll calculations, statutory deductions, pay cycle and approval rules remain unresolved.
