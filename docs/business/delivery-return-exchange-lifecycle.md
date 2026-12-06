# Delivery, return and exchange workflow analysis

Source: preserved BRD §§7–10 and 16, refined by confirmed delivery/inventory rules. See the order lifecycle for order creation/reservation and full-order dispatch.

## Delivery confirmation
1. Full order is dispatched from its single assigned store; units enter courier custody.
2. Courier tracking observations are stored as external snapshots and kept separate from internal order state.
3. Authorized employee confirms actual delivery outcome per product line, including delivered and not-delivered/returned quantities with note, timestamp and actor.
4. Confirmation validates against line quantities and is idempotent. Corrections after dispatch are explicit audit events.
5. Delivered quantity is the sole confirmed quantity eligible to complete sales and recognize COGS under approved accounting mappings. Unconfirmed/courier-held quantities remain in custody and cannot be called delivered just because provider status says so.

## Physical returns
1. Courier status may indicate return, but adds no store stock.
2. When parcel physically arrives, employee records the actual receiving store (either physical store), original order/line/variant, count, date and condition.
3. Returned quantity enters return-awaiting-inspection custody/quarantine.
4. Inspect and record good/sellable, damaged, defective, missing or further inspection. Only inspected sellable quantities are released to available inventory at actual receiving store.
5. Preserve courier return, physical receipt, inspection and sellable release as distinct dated events.

## Return types that must not be conflated
- **Refused/not accepted at initial delivery:** may never have been delivered to customer; remains courier-held until physically received.
- **Customer return after delivery:** goods were previously delivered; their return is a new event after sale recognition and may require credit/refund/COGS reversal.
- **Return-to-sender / courier return:** provider tracking signal only; physical return can be delayed or fail.

BRD uses “returned” ambiguously for some units not marked delivered. Confirm the reporting quantity equation (OPEN decision) before defining database constraints or finance reversal. Preserve separate facts even if UI displays one summarized outcome.

## Exchanges
BRD-required exchange fields: original order/product/variant/returned qty; replacement product/variant/qty; replacement source store; return receiving store; status; amount payable/refundable; employee. Original/replacement movements are independent; replacement may dispatch separately.

Candidate safe operational sequence: open exchange linked to original line; record/receive and inspect original return where physically applicable; reserve replacement from one source store; dispatch replacement as a separate complete parcel/courier fulfillment; reconcile any price difference through approved payment/accounting flow; retain cancellation/failed-replacement history. This is a recommended workflow, not a final policy.

## Questions before implementation
Refused vs delivered-then-returned quantity arithmetic; at-door returned stock location and custody; return/refund deadlines; exchange allowed before initial return arrival; replacement reservation point; price/discount/packaging/shipping treatment; refund/collection method; damaged item ownership/write-down; WAC basis when sellable goods return; accounting reversal and original tax treatment. Do not guess.
