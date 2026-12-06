# BRD-to-domain traceability (Phase 01)

Primary source: `docs/business/business-requirements.md` (original `BRD.txt`, exact copied SHA-256 `1466dd19f256254a29af24b619299f29c54401c17e419856b75182c6b4d00dbf`). This matrix maps each source section to its domain owner and downstream analysis. It records analysis coverage, not implementation completion.

| BRD section | Requirement scope | Domain owner(s) | Analysis reference / key treatment |
|---|---|---|---|
| 1 Business overview | Channels, two stores, products, orders, courier deliveries/returns and batched payments | Organization, Catalog, Sales, Inventory, Courier, Finance | `business-rules.md`; `domain-model.md`; single-store, line-level and Payment ID rules |
| 1.1 Main operations | 14 business areas from catalog/inventory through audit/reporting | All listed bounded contexts | `module-boundaries.md`; phases remain unimplemented |
| 2 Store and inventory management | Two stores; store metadata/employee assignments; variant catalog; per-store/consolidated/committed/courier/return/damaged stock | Organization, Catalog, Inventory, People, IAM | `domain-model.md`; `inventory/lifecycle.md`; inventory buckets and reservation overlay |
| 3 Inventory operations | Physical/available/reserved states; receiving; partial transfer lifecycle, status/discrepancy/audit | Inventory, Procurement | `inventory/lifecycle.md`; `purchase-and-transfer-lifecycle.md` |
| 4 Purchase management | Supplier; multi-line purchase; unit prices/additional costs; partial receipts and purchase history/costing | Procurement, Inventory, Finance | `purchase-and-transfer-lifecycle.md`; WAC confirmed, additional cost allocation open |
| 5 Customer management | Reusable customer, phone/address/history and multiple orders | Customers, Sales | `domain-model.md`; order lifecycle snapshots and PII protections |
| 6 Order management | Sources, salesperson, customer and order inputs, multi-line variants, discounts/shipping/packaging/COD, one-store allocation | Sales, Customer, Inventory | `business/order-lifecycle.md`; one store per complete order, no split allocation |
| 7 Order status management | Status list/filter/history, editable before dispatch, controlled post-dispatch changes, line delivery quantities/outcomes | Sales, IAM, Audit, Inventory, Finance | `business/order-lifecycle.md`; status history separate from courier; quantity ambiguity open |
| 8 Courier management/API | Parcel booking, bulk successes/failures/duplicates, tracking snapshots, separate courier/internal statuses | Courier, Sales, Inventory | `domain-workflows.md`; Steadfast confirmed; official contract must be verified |
| 9 Delivery/partial/return | Manual line delivery, physical receiving, inspection outcomes, return at either store | Sales, Inventory, Courier | `delivery-return-exchange-lifecycle.md`; no inventory restoration on tracking alone |
| 10 Exchange management | Linked original/replacement variants and qty; return/source stores; payable/refundable amount; separate replacement dispatch | Sales, Inventory, Courier, Finance | `delivery-return-exchange-lifecycle.md`; commercial/accounting policy open |
| 11 Courier payment | Payment ID fetch; multi-order settlement; order matching; unmatched; snapshots/refetch; adjustments | Courier, Sales, Finance | `integrations/courier-settlement-lifecycle.md`; idempotent snapshots/postings |
| 12 Profit/loss | Example order profit, delivered product cost, packaging; P&L and financial information | Sales, Inventory, Finance | `accounting/event-posting-architecture.md`; accrual and delivered-only override; formula reconciliation open |
| 13 Employee management | Profiles/history, roles, store assignments, individual accounts, activity, attendance/salary | People, IAM, Audit, Finance | `security/employee-permission-model.md`; customizable/store-scoped permissions confirmed |
| 14 Expense management | Category/amount/date/store/method/description/actor/evidence; order/general expenses | Finance | `accounting/event-posting-architecture.md`; distinction of courier deducted fees vs expense remains open |
| 15 Reports/dashboard | Operational, inventory, order, courier and financial KPIs and filters | Reporting + source modules | `domain-model.md`; definitions/source reconciliation needed before reporting |
| 16 System-wide rules | Variant identity, separate stock, multi-line order, partial delivery, courier returns, costs, Payment ID, audit/history | Inventory, Sales, Courier, Finance, IAM, Audit | Cross-module invariants in `domain-workflows.md` and `inventory/lifecycle.md` |
| 17 Required system menu | Functional navigation sections | Frontend + corresponding domain modules | Module boundaries and frontend phases; menu is a product information architecture requirement, not yet UI implementation |
| 18 Expected outcome | End-to-end centralized operation and traceability goals | All modules | Acceptance map follows above; Phase 16 must test full workflows and reconciliation |

## Source vs confirmed clarification notes
- The original BRD source remains untouched. Confirmed user decisions override conflicts without deleting the original BRD wording. Detailed reconciliation is at `docs/business/decision-reconciliation.md`.
- Important differences include business-wide weighted average instead of any implied purchase-batch/FIFO cost basis, financial neutrality of inter-store transfers, one-store complete-order fulfillment, delivered-only recognition, both Steadfast integration types, BDT/fiscal/accrual defaults, and restricted manual journals.
- Coverage means the domain is assigned and requirements analyzed; it does **not** indicate any feature is implemented or tested.
