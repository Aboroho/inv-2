
You are senior software engineer building robust data intensive application and inventory management system. Here is my business description. I want to build a inventory management system for my business. You will work as a prompt manager for AI agent to build the system. 

Tech stack : NestJS api, Nextjs front-end, Prisma with mysql.
First, I want to build API with proper documentation. The api should be use standalone. API logic should be separated from the front-end. Documentation should be very descriptive. Code should be modular. The system architecture should be scalable. 

Hosting Plan : Hostinger shared business hosting.

Ask as a software architect to write code for AI agents.
I have multiple ai agents. One agent finish and other may start. The new agent should get the context. You have to design the structure so that multiple agent can work with project without losing context

Ask me if you need further information.

# BUSINESS REQUIREMENTS DOCUMENT (BRD)

## Inventory, Order, Employee, Courier & Financial Management System

**Business:** Women's Shoes & Bags Retail Business
**Document Type:** Business Operations & Functional Requirements
**Purpose:** Development of a centralized business management and inventory management web application

---

# 1. BUSINESS OVERVIEW

We operate an online and offline retail business selling women's shoes and bags.

Our business receives orders primarily through Facebook. We also sell products through our website and physical stores.

We have two physical stores, and inventory must be managed separately for each store. Products can be transferred between the two stores when stock is needed at another location.

Our sales team collects customer orders and enters them into the management system. Orders can contain multiple products, and each product may have different variations, such as size and color.

After an order is prepared, it is dispatched through our courier company. The courier handles delivery and collects payment from customers. Customers may receive all products, receive only some products, or return the entire order.

The courier transfers collected money to us in batches. Each payment has a unique Payment ID and can contain settlements for multiple orders. We need to allocate these payments to individual orders and maintain accurate financial records.

We also need to manage employees, their responsibilities, attendance-related information, permissions and operational activities.

The proposed system must centralize all these operations and replace our existing Google Sheets-based management process.

## 1.1 Main Business Operations

The system must cover the following business areas:

1. Product and Product Variant Management
2. Multi-Store Inventory Management
3. Inter-Store Stock Transfers
4. Purchase and Stock Receiving
5. Customer Management
6. Order Creation and Management
7. Order Status Management
8. Courier Management and API Integration
9. Delivery, Partial Delivery and Return Management
10. Courier Payment and Financial Adjustment
11. Employee Management
12. Expense and Accounting Management
13. Business Reports and Dashboard
14. User Activity and Operational History

---

# 2. STORE AND INVENTORY MANAGEMENT

## 2.1 Multiple Store Management

We have two physical stores, and each store maintains its own inventory.

The system must allow us to manage both stores independently while maintaining a consolidated view of the entire business.

Each store should have:

- Store name
- Store identification
- Store address
- Store contact information
- Assigned employees
- Store-specific inventory
- Store-specific stock movements
- Store-specific operational reports

The system must allow authorized employees to view inventory from both stores according to their responsibilities.

### Example

| Product      | Variant    | Store 1 | Store 2 | Total |
| ------------ | ---------- | ------: | ------: | ----: |
| High Heel 01 | Black / 37 |      10 |       5 |    15 |
| High Heel 01 | Black / 38 |       8 |      12 |    20 |
| High Heel 01 | Red / 37   |       5 |       3 |     8 |
| Handbag 01   | Brown      |      15 |      10 |    25 |

We must be able to see:

- Stock available in Store 1.
- Stock available in Store 2.
- Total stock across both stores.
- Stock reserved for customer orders in each store.
- Stock currently dispatched to customers.
- Stock in transit between stores.
- Stock awaiting return inspection.
- Damaged and unsellable stock.

The inventory of one store must not automatically be treated as available inventory in the other store.

## 2.2 Product Management

We sell different types of women's shoes and bags.

The system must allow authorized employees to create, edit, view and manage products.

Each product should contain:

- Product name
- Product code or SKU reference
- Product category
- Product images
- Product description
- Selling price
- Product status (active or inactive)
- Product variants
- Purchase history

Product categories should support items such as:

- Women's Heels
- Women's Flats
- Women's Sandals
- Women's Boots
- Women's Bags
- Other product categories

## 2.3 Product Variant Management

Products may have different sizes and colors.

For example, a shoe may have the following variations:

- Black – Size 36
- Black – Size 37
- Black – Size 38
- Red – Size 36
- Red – Size 37
- Red – Size 38

A bag may have different colors but no size variations.

Each product variation must be independently identifiable and maintain its own inventory.

The system must support:

- Creating variants.
- Adding or removing available sizes.
- Adding or removing colors.
- Assigning a unique SKU to each variant.
- Managing selling prices.
- Viewing stock for each variant.
- Viewing purchase history for each variant.
- Viewing stock in both stores separately.

The system must not treat different sizes or colors of the same product as interchangeable inventory.

---

# 3. INVENTORY OPERATIONS

## 3.1 Store-Specific Inventory

Inventory must be maintained separately for each store.

The system must show the current physical stock of every product variant in each store.

We need to distinguish between:

- Physical stock: Products physically present in the store.
- Reserved stock: Products allocated to customer orders but not yet dispatched.
- Available stock: Products that can be allocated to new orders.
- In-transit stock: Products being transferred between stores.
- Courier stock: Products currently held by the courier.
- Returned stock awaiting inspection.
- Damaged or unsellable stock.

Available stock should reflect reservations and other stock commitments.

## 3.2 Stock Receiving

When products arrive from a supplier or purchase, employees must record the received quantities.

Stock receiving must identify:

- Which product was received.
- Which variant was received.
- Quantity received.
- Receiving store.
- Purchase reference.
- Purchase cost.
- Receiving date.
- Employee responsible for receiving.

Products must increase the inventory of the store where they are physically received.

The system must support partial receiving of purchased products.

For example, if we purchase 100 pairs of shoes but initially receive only 60 pairs, the system should record 60 as received and 40 as remaining.

Further receiving records should be associated with the same purchase.

## 3.3 Inter-Store Stock Transfer

We need the ability to transfer products from one store to another.

For example, Store 1 may have insufficient stock of a particular shoe size while Store 2 has excess stock.

An authorized employee should be able to create a stock transfer request.

### Stock transfer process

1. Select the source store.
2. Select the destination store.
3. Select products and variants.
4. Enter transfer quantities.
5. Create the transfer request.
6. Source store prepares the products.
7. Products are dispatched from the source store.
8. Products remain identified as in transit.
9. Destination store receives the products.
10. Destination store confirms the received quantities.
11. The transfer is completed.

### Example

Store 1 sends products to Store 2.

| Product      | Variant    | Transfer Quantity |
| ------------ | ---------- | ----------------: |
| High Heel 01 | Black / 37 |                 5 |
| High Heel 01 | Black / 38 |                 3 |
| Handbag 01   | Brown      |                 4 |

The system must record:

- Transfer ID
- Source store
- Destination store
- Products and variants
- Requested quantities
- Dispatched quantities
- Received quantities
- Transfer date
- Dispatch employee
- Receiving employee
- Transfer status
- Notes and discrepancies

### Transfer statuses

- Draft
- Requested
- Approved
- Processing
- Dispatched
- Partially Received
- Received
- Completed
- Canceled

The system must not treat transferred products as available in the destination store before they are physically received and confirmed.

It must also identify discrepancies between dispatched and received quantities.

The transfer history must remain available for future auditing.

---

# 4. PURCHASE MANAGEMENT

We purchase products from suppliers and increase inventory when products are physically received.

The system must provide a purchase management section.

### Purchase creation

Employees should be able to:

- Select a supplier.
- Enter purchase date.
- Add multiple products.
- Select product variants.
- Enter quantities.
- Enter unit purchase prices.
- Enter additional purchase expenses.
- Enter purchase notes.
- Select the receiving store.

### Purchase receiving

A purchase may arrive in multiple shipments.

The system must support:

- Full receiving.
- Partial receiving.
- Multiple receiving records.
- Remaining quantity tracking.
- Receiving date.
- Receiving employee.
- Purchase cost history.

### Purchase-based product costing

We purchase the same product at different times and sometimes at different prices.

Therefore, the system must preserve the cost of individual purchase batches.

Example:

| Purchase   | Product            | Quantity | Unit Cost |
| ---------- | ------------------ | -------: | --------: |
| Purchase A | Black High Heel 37 |       20 |      ৳700 |
| Purchase B | Black High Heel 37 |       30 |      ৳800 |
| Purchase C | Black High Heel 37 |       15 |      ৳750 |

The system must retain these purchase costs for inventory valuation and profit calculation.

---

# 5. CUSTOMER MANAGEMENT

The system must maintain customer information independently of individual orders.

Customer information should include:

- Customer name
- Phone number
- Alternative phone number
- Address
- District
- Area
- Customer notes
- Previous orders
- Order history
- Delivery history
- Return history
- Total purchase amount

A customer may place multiple orders over time.

When creating an order, employees should be able to select an existing customer or register a new customer.

The system should help identify previous customers using their phone numbers.

Customer information should be reusable so employees do not need to enter the same information repeatedly.

---

# 6. ORDER MANAGEMENT

Order management is one of the most important parts of the system.

Customers primarily place orders through our Facebook page. Customers may also order through our website or physical stores.

One order can contain multiple products and multiple variants.

## 6.1 Order Creation

The system must provide a dedicated Create Order option.

Employees should be able to enter:

### Customer information

- Customer name
- Phone number
- Alternative phone number
- Full delivery address
- District
- Area
- Customer notes

### Order information

- Order date
- Order source
- Assigned salesperson
- Order notes
- Shipping information
- Discount, if applicable
- Packaging charge, where applicable

Order sources should include:

- Facebook
- Website
- Physical Store
- Other

### Product information

Employees should be able to add multiple products to one order.

For each product line:

- Select product.
- Select color.
- Select size, where applicable.
- Enter quantity.
- Enter selling price.
- Apply line-level discount if applicable.
- View subtotal.

The system should calculate:

- Total product quantity.
- Total product selling amount.
- Total discount.
- Shipping charge.
- Final order amount.
- COD amount.

The salesperson must be able to review the complete order before saving it.

## 6.2 Order Store Allocation

Because we have two stores, the system must identify which store will fulfill each customer order.

The system must allow authorized employees to select the source store for an order.

The selected store must have sufficient available inventory for the order.

The system should display the available quantities in both stores to help employees decide where an order can be fulfilled.

The system must maintain a record of the store responsible for fulfilling the order.

## 6.3 Multiple Product Orders

An order must support multiple product lines.

For example:

Order ID: ORD-1001

| Product      | Variant    | Quantity |  Price |
| ------------ | ---------- | -------: | -----: |
| High Heel 01 | Black / 38 |        1 | ৳1,500 |
| High Heel 02 | Red / 37   |        1 | ৳1,800 |
| Handbag 01   | Brown      |        1 | ৳1,200 |

The system must preserve the individual product information even when the overall order status changes.

---

# 7. ORDER STATUS MANAGEMENT

We need to manage order progress throughout its lifecycle.

The system must provide an Order List with filtering, searching, viewing and editing options.

### Main order statuses

- Pending
- Confirmed
- Processing
- Ready for Dispatch
- Dispatched
- Delivered
- Partially Delivered
- Returned
- Canceled
- On Hold

The system must allow authorized employees to update order statuses according to the actual operational situation.

### Order status management requirements

- Orders must be searchable by Order ID.
- Orders must be searchable by customer phone number.
- Orders must be filterable by status.
- Orders must be filterable by date.
- Orders must be filterable by salesperson.
- Orders must be filterable by source.
- Orders must be filterable by store.
- Employees must be able to view complete order details.
- Employees must be able to edit orders according to their permissions.
- Status changes must be recorded with employee and date information.

### Order item status

The system must also track delivery results at the individual product level.

A customer may receive some products and return others.

For every order item, the system must record:

- Ordered quantity
- Delivered quantity
- Returned quantity
- Outstanding quantity, if any
- Delivery outcome

Example:

| Product         | Ordered | Delivered | Returned |
| --------------- | ------: | --------: | -------: |
| Black High Heel |       1 |         1 |        0 |
| Brown Handbag   |       1 |         0 |        1 |
| Red High Heel   |       2 |         1 |        1 |

The overall order should automatically reflect the final outcome based on the individual product quantities.

A partially delivered order must not be treated as completely returned or completely delivered.

### Order editing

Before dispatch, authorized staff should be able to edit customer information, product lines, quantities, prices and other order details.

After dispatch, changes must be controlled and recorded.

Historical delivery, inventory and financial information must not be silently overwritten.

---

# 8. COURIER MANAGEMENT AND API INTEGRATION

We currently use one courier company for delivering customer orders.

The system must include courier management functionality and support bulk order entry through the courier company's API.

## 8.1 Courier Parcel Creation

When an order is ready for dispatch, employees should be able to prepare it for courier booking.

The courier booking information includes:

- Customer name
- Phone number
- Delivery address
- COD amount
- Order reference
- Parcel information
- Delivery instructions, if applicable

The system should retain the courier's unique parcel or consignment ID against our internal Order ID.

## 8.2 Bulk Courier Entry

We need the ability to select multiple orders and submit them to the courier in bulk through the courier API.

### Bulk entry process

1. Open the Order List.
2. Filter orders that are ready for dispatch.
3. Select multiple orders.
4. Review the selected orders.
5. Verify customer and delivery information.
6. Verify COD amounts.
7. Submit the selected orders to the courier.
8. Receive courier booking responses.
9. Store courier parcel IDs and booking information.
10. Identify successful and unsuccessful bookings.

The system must clearly show:

- Successfully submitted orders.
- Failed submissions.
- Orders requiring correction.
- Duplicate booking attempts.
- Courier-generated tracking IDs.

If some orders fail during bulk submission, successful bookings must remain recorded. Failed orders should be identifiable for correction and resubmission.

The system must prevent accidental duplicate courier bookings.

## 8.3 Courier Status Updates

The system should support receiving courier status information through the courier API.

Courier statuses must remain separate from our internal order statuses.

The system should retain courier status history and show the latest available status.

Courier delivery information is not automatically considered the final product-level delivery confirmation.

Our staff must manually confirm which products were actually delivered and which were returned.

## 8.4 Courier Parcel Tracking

Employees should be able to view:

- Internal Order ID
- Courier parcel ID
- Booking date
- Dispatch date
- Courier status
- COD amount
- Delivery result
- Return information
- Courier charge
- Payment settlement information

---

# 9. DELIVERY, PARTIAL DELIVERY AND RETURN MANAGEMENT

Customers can have three possible order outcomes:

1. Receive all ordered products.
2. Receive some products and return the remaining products.
3. Return all ordered products.

Partial delivery is an important part of our business.

## 9.1 Manual Delivery Confirmation

We manually identify which products were delivered and which products were returned.

The system must provide a screen where authorized employees can confirm the actual delivery results.

For each order item, employees must enter:

- Delivered quantity
- Returned quantity
- Notes, if necessary

The system must ensure that the confirmed quantities are consistent with the originally ordered quantities, except where a discrepancy is explicitly recorded.

## 9.2 Returned Product Receiving

Courier return status and physical warehouse receiving must be treated as separate events.

When the courier returns a parcel, employees must record the return.

When the parcel physically arrives at the store, employees must inspect the products.

### Return inspection information

- Original Order ID
- Returned product
- Product variant
- Returned quantity
- Receiving store
- Receiving date
- Receiving employee
- Product condition
- Inspection result
- Notes

### Product condition

Returned products may be:

- Good and sellable.
- Damaged.
- Defective.
- Missing.
- Under further inspection.

Only products approved as sellable should return to available inventory.

The system must preserve the original order and return history.

## 9.3 Return Across Two Stores

Returned products may be physically received at either store.

The system must identify the store where the returned products were actually received.

Inventory must increase in the receiving store, not automatically in the original dispatching store.

---

# 10. EXCHANGE MANAGEMENT

Customers may request product exchanges.

For example, a customer orders a shoe in size 38 but wants to exchange it for size 39.

The system must support exchange records linked to the original order.

Exchange operations must identify:

- Original order
- Original product
- Original variant
- Returned quantity
- Replacement product
- Replacement variant
- Replacement quantity
- Source store for replacement
- Return receiving store
- Exchange status
- Additional amount payable or refundable
- Responsible employee

The exchange process should allow the replacement product to be dispatched separately.

The original product and replacement product must have independent inventory movements.

---

# 11. COURIER PAYMENT MANAGEMENT

The courier company provides us with a unique Payment ID whenever a payment is made.

We do not manually enter individual order payment information. Instead, we enter the Payment ID into our management system, and the system retrieves the payment information from the courier company's API.

A single Payment ID may contain multiple orders and their corresponding payment information.

## 11.1 Payment Creation

The system must provide an option to create a courier payment record.

The payment creation form should contain:

- Payment ID
- Payment date (if available or retrieved from the API)
- Optional internal notes

The Payment ID is the primary reference used to retrieve the courier payment information.

## 11.2 Fetch Courier Payment Information

After entering and submitting the Payment ID, the system must request the corresponding payment information from the courier API.

The API response may contain:

- Payment ID
- Payment date
- Total payment amount
- List of associated orders
- Internal or courier order reference
- Order ID
- Amount collected from the customer
- Courier delivery charge
- Return charge, if applicable
- Other deductions or adjustments
- Net payable amount for each order

The system must display the retrieved payment information for review.

If the API request fails or the Payment ID is invalid, the system must clearly show the error and allow the employee to retry.

## 11.3 Update Internal Order Information

The most important purpose of courier payment fetching is to update our existing internal order records.

The courier API response contains an Order ID for each associated order.

The system must use this Order ID to find the corresponding internal order and update its courier payment-related information.

For each matched order, the system should update:

- Courier Payment ID
- Amount collected from customer
- Courier delivery charge
- Return charge, if applicable
- Other courier deductions
- Net amount payable
- Payment date
- Payment settlement information

The retrieved information must be associated with the correct internal order using the Order ID.

The system must not create duplicate customer orders while processing courier payment information.

If an order ID from the courier response cannot be matched with an internal order, it must be shown separately as an unmatched order for review.

## 11.4 Payment Order List and Review

After fetching the courier information, the system must show all orders associated with that Payment ID.

Employees should be able to review:

- Internal Order ID
- Customer name
- Customer phone number
- Courier-collected amount
- Courier charge
- Return charge
- Other deductions
- Net payable amount
- Internal order status
- Payment update status

The system must provide a consolidated view of all orders included in one courier payment.

Employees should be able to open individual orders directly from this list to review their complete information.

## 11.5 Payment Summary

For every Payment ID, the system should display a summary of the retrieved courier data.

The summary should include:

- Payment ID
- Payment date
- Total number of associated orders
- Total amount collected
- Total courier charges
- Total return charges
- Total other deductions
- Total net payable amount
- Number of successfully matched orders
- Number of unmatched orders
- Number of successfully updated orders

The system should preserve the fetched payment information and allow employees to view it later.

## 11.6 Payment Re-fetch and Update

Employees should be able to fetch the information again using an existing Payment ID when necessary.

If the courier API provides updated information, the system should identify changes and update the corresponding internal order payment fields.

Previously retrieved information should remain traceable so that changes can be reviewed.

The system must prevent duplicate processing of the same Payment ID and avoid duplicate financial transactions when payment information is fetched multiple times.

## 11.7 Payment Adjustment

We need a simple manual payment adjustment option for situations where the courier payment information requires correction.

An authorized employee should be able to record an adjustment against the relevant order or payment.

Adjustment information should include:

- Related Payment ID
- Related Order ID, where applicable
- Adjustment amount
- Adjustment type
- Reason
- Date
- Responsible employee
- Notes

Manual adjustments must remain distinguishable from information retrieved directly from the courier API.

The original courier API data must remain available for reference.

## 11.8 Expected Payment Workflow

1. Receive a Payment ID from the courier company.
2. Open the Courier Payments section.
3. Create a payment record.
4. Enter the Payment ID.
5. Fetch payment information through the courier API.
6. Retrieve the list of orders and their payment details.
7. Match each order using its Order ID.
8. Update the corresponding internal order payment fields.
9. Display all associated orders in the payment details page.
10. Review the payment information and unmatched orders.
11. Make manual adjustments if necessary.
12. Save the payment record and retain its history.

**Important:** Our staff only needs to enter the Payment ID. Order-wise payment information must be retrieved from the courier API and automatically matched with our existing internal orders. We do not want employees to manually enter the collected amount, courier charge or other payment details for each order.

# 12. PROFIT AND LOSS MANAGEMENT

Our current order-level profit calculation is:

**Profit = Amount Received from Courier - Delivered Product Cost - Packaging Charge**

We only deduct the purchase cost of products that customers actually receive.

If an order contains three products and the customer receives two while returning one, the cost of only the two delivered products is included in the sale's cost.

The returned product remains inventory after it is physically received and approved.

### Example

| Particulars                  |     Amount |
| ---------------------------- | ---------: |
| Amount received from courier |     ৳3,200 |
| Cost of delivered product 1  |       ৳800 |
| Cost of delivered product 2  |       ৳900 |
| Cost of returned product     |         ৳0 |
| Packaging charge             |        ৳50 |
| **Order profit**             | **৳1,450** |

The system must calculate profit using actual purchase-based product costs.

It must also distinguish between courier charges already deducted from the courier settlement and charges that still need to be recorded as expenses.

## 12.1 Financial Management

We also need to manage general business finances.

Required financial information includes:

- Sales revenue
- Purchase expenses
- Product cost
- Courier expenses
- Packaging expenses
- Employee salaries
- Store expenses
- Other business expenses
- Cash received
- Bank transactions
- Courier receivables
- Supplier payables
- Owner investments and withdrawals

We require proper financial transaction records and double-entry accounting.

The system should provide order-level profitability as well as overall business financial reports.

---

# 13. EMPLOYEE MANAGEMENT

We have employees who perform different business activities.

The system must include a dedicated Employee Management section.

Employees should have individual profiles and identifiable accounts for accessing the system.

## 13.1 Employee Information

Each employee profile should contain:

- Employee ID
- Full name
- Phone number
- Address
- Email address, if available
- Joining date
- Assigned store
- Job position
- Department
- Employment status
- Salary information
- Emergency contact
- Employee notes

Employee records should be maintained even when an employee leaves the business, so historical transactions remain associated with the correct person.

## 13.2 Employee Roles and Responsibilities

Employees may work in different positions.

Examples:

- Salesperson
- Store Manager
- Inventory Manager
- Inventory Staff
- Purchase Manager
- Courier Operations Staff
- Accountant
- Business Manager
- Administrator

The system should allow management to assign responsibilities and access permissions according to employee roles.

## 13.3 Employee Store Assignment

Since we have two stores, employees must be associated with their assigned store.

The system should identify:

- Which store an employee works at.
- Which store's inventory they can manage.
- Which orders they can process.
- Whether they can access information from both stores.
- Whether they can approve stock transfers.
- Whether they can manage financial transactions.

Some employees may have responsibilities across both stores.

## 13.4 Employee User Accounts and Permissions

Every employee who uses the system should have an individual login account.

The system must support permission management.

Examples:

**Salesperson**

- Create customer orders.
- View assigned orders.
- Edit permitted order information.
- Update order statuses according to permissions.

**Inventory Staff**

- View store inventory.
- Receive purchases.
- Process stock transfers.
- Receive returned products.
- Perform authorized stock adjustments.

**Store Manager**

- Monitor store operations.
- View store reports.
- Approve assigned operational activities.

**Accountant**

- Manage courier payments.
- Record payment adjustments.
- Manage expenses.
- View financial reports.

**Administrator**

- Manage system settings.
- Manage employees and permissions.
- Access business-wide records.

Management should be able to customize permissions rather than being restricted to fixed roles.

## 13.5 Employee Activity History

The system must record which employee performs important business activities.

For example:

- Order created by.
- Order edited by.
- Product created by.
- Purchase received by.
- Stock transferred by.
- Parcel dispatched by.
- Delivery confirmed by.
- Returned product received by.
- Payment entered by.
- Payment adjusted by.
- Expense recorded by.

This information is necessary for accountability and operational auditing.

## 13.6 Attendance and Salary Management

We also need the ability to maintain basic employee attendance and salary information.

Required information may include:

- Attendance date
- Present/absent status
- Leave records
- Late attendance
- Monthly salary
- Salary payments
- Salary advances
- Salary deductions
- Outstanding salary

Employee attendance and salary records should be available for management and accounting purposes.

---

# 14. EXPENSE MANAGEMENT

The system must provide an option to record business expenses.

Expenses may include:

- Packaging materials
- Courier charges
- Store rent
- Electricity
- Internet
- Employee salaries
- Transportation
- Maintenance
- Other operational expenses

Each expense should contain:

- Expense category
- Amount
- Date
- Store, where applicable
- Payment method
- Description
- Responsible employee
- Supporting documents or notes

The system must distinguish expenses associated with individual orders from general business expenses.

---

# 15. REPORTS AND BUSINESS DASHBOARD

Management needs a consolidated view of both stores and the entire business.

## 15.1 Dashboard

The dashboard should display important business information.

Examples:

- Today's orders
- Total orders
- Pending orders
- Orders ready for dispatch
- Dispatched orders
- Delivered orders
- Partially delivered orders
- Returned orders
- Today's sales
- Total delivered sales
- Outstanding courier payments
- Recent courier settlements
- Total inventory
- Store-wise inventory
- Low-stock products
- Stock in transit between stores
- Pending stock transfers
- Pending purchase receiving
- Returned products awaiting inspection
- Monthly profit and expenses

The dashboard should support date and store filters where relevant.

## 15.2 Inventory Reports

- Store-wise stock report
- Consolidated inventory report
- Product variant stock report
- Available stock report
- Reserved stock report
- Courier stock report
- Inter-store transfer history
- Purchase history
- Stock movement history
- Damaged product report
- Low-stock report
- Returned stock report

## 15.3 Order Reports

- Daily order report
- Monthly order report
- Store-wise orders
- Salesperson-wise orders
- Source-wise orders
- Product-wise sales
- Delivered orders
- Partially delivered orders
- Returned orders
- Canceled orders
- Delivery success rate
- Return rate

## 15.4 Courier Reports

- Courier booking history
- Courier delivery status
- Pending courier deliveries
- Returned parcels
- Courier charges
- Courier payment history
- Order-wise settlement report
- Unsettled orders
- Payment adjustment report
- Settlement discrepancies

## 15.5 Financial Reports

- Daily sales
- Monthly sales
- Product cost
- Gross profit
- Order-wise profit
- Store-wise profit
- Packaging expenses
- Courier expenses
- General expenses
- Employee salary expenses
- Cash and bank balances
- Outstanding receivables
- Outstanding payables
- Profit and loss statement
- Balance sheet

Reports should be filterable by date, store, employee, product and relevant business status.

---

# 16. SYSTEM-WIDE BUSINESS RULES

The following rules must be respected throughout the system.

1. Every product variant must have independently identifiable inventory.
2. Inventory must be maintained separately for both stores.
3. Stock transferred between stores must have a complete transfer history.
4. Stock in transit must not be treated as available stock in either store.
5. Order creation must account for available inventory.
6. An order may contain multiple product lines.
7. A product line must retain its ordered, delivered and returned quantities.
8. Partial delivery must be supported.
9. Partial dispatch is not part of our current operating process.
10. Courier status and internal order status must remain distinguishable.
11. Courier return status does not automatically mean warehouse stock has been received.
12. Returned products must be inspected before being made available for sale.
13. Damaged products must be distinguished from sellable products.
14. Product costs must be traceable to actual purchases.
15. Courier payments must be recorded against their Payment IDs.
16. A courier payment may contain multiple orders.
17. Payment adjustments must preserve their reasons and history.
18. An order may have multiple payment allocations when necessary.
19. Employees must have individual accounts and identifiable activities.
20. Employee permissions must reflect their responsibilities.
21. Important business activities must have a responsible employee and timestamp.
22. Historical inventory, order and financial records must remain traceable.
23. Corrections to completed operations must be recorded rather than silently replacing historical information.

---

# 17. REQUIRED SYSTEM MENU

The application should provide the following business sections.

## Dashboard

- Business Overview
- Store Overview
- Recent Activities

## Products

- Product List
- Create Product
- Product Categories
- Product Variants
- SKU Management

## Inventory

- Inventory Overview
- Store-wise Inventory
- Stock Movement History
- Stock Adjustment
- Stock Transfer
- Transfer History
- Damaged Inventory

## Purchases

- Purchase List
- Add Purchase
- Purchase Receiving
- Purchase History
- Suppliers

## Orders

- Create Order
- Order List
- Order Details
- Order Status Management
- Delivery Confirmation
- Return Management
- Exchange Management

## Courier

- Courier Booking
- Bulk Courier Entry
- Courier Parcel List
- Courier Tracking
- Courier Status Updates
- Courier Return Management

## Courier Payments

- Payment List
- Add Payment
- Payment Details
- Order-wise Payment Allocation
- Payment Adjustment
- Settlement Reconciliation
- Unsettled Orders

## Employees

- Employee List
- Add Employee
- Employee Profile
- Employee Roles and Permissions
- Store Assignment
- Attendance
- Leave Management
- Salary Management
- Employee Activity History

## Expenses & Accounting

- Expense List
- Add Expense
- Expense Categories
- Financial Transactions
- Chart of Accounts
- Accounting Entries
- Profit and Loss
- Balance Sheet

## Reports

- Sales Reports
- Inventory Reports
- Store Reports
- Order Reports
- Courier Reports
- Employee Reports
- Financial Reports

## Settings

- Store Management
- User Management
- Business Information
- Order Status Configuration
- Product Categories
- Courier Configuration
- Permissions

---

# 18. EXPECTED BUSINESS OUTCOME

The purpose of this system is to establish one centralized management platform for our entire business.

After implementation, we should be able to:

1. Manage products, sizes, colors and SKUs.
2. Maintain independent inventories for two stores.
3. Transfer stock between stores with complete tracking.
4. Record purchases and partial product receiving.
5. Track the actual purchase cost of every product.
6. Create customer orders containing multiple products.
7. Assign orders to the appropriate store.
8. Manage orders throughout their lifecycle.
9. Submit multiple orders to the courier through API integration.
10. Track courier parcel information.
11. Manually confirm delivered and returned products.
12. Receive and inspect returned inventory.
13. Manage product exchanges.
14. Record courier payments against Payment IDs.
15. Allocate courier payments to individual orders.
16. Make and track financial adjustments.
17. Calculate actual order-level profit.
18. Maintain business-wide accounting records.
19. Manage employees, their responsibilities and access permissions.
20. Monitor employee activities.
21. View business performance across both stores.
22. Generate operational, inventory and financial reports.

**The system must provide a reliable, centralized and traceable record of every important business operation, from product purchasing and customer order creation to stock movement, delivery, returns, courier settlement and final profitability.**

---

# END OF BUSINESS REQUIREMENTS DOCUMENT

