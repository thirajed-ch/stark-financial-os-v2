# STARK 3.0 — Master Specification

## 1. Product definition
STARK is a personal finance and wealth overview tool. Its primary job is to let a user quickly answer:
1. How much money came in this month?
2. How much did I spend, separated into cash/bank and credit card?
3. How much budget remains?
4. What assets and liabilities have I recorded?

**Product principle:** simple by default, complete when needed. Prefer familiar Thai labels, short forms, clear totals and progressive disclosure over dense dashboards.

## 2. Confirmed design direction
- Design A: Minimal Premium.
- Scope: Balanced.
- iPhone-first; responsive on tablet and desktop.
- Palette: Graphite `#171B24`, Ivory `#F5F6F3`, Emerald `#20B486`, muted coral `#D96B70`, blue `#6688D8`, white surface.
- One consistent icon family (Lucide-style outline SVG); no mixed emoji/text glyph iconography in navigation.
- Thai is the default UI language; use plain language, not accounting jargon unless explained.

## 3. Navigation
Five primary destinations:
1. **หน้าหลัก** — monthly overview and key balances.
2. **รายการ** — search, filter, edit and review transactions.
3. **บันทึก** — prominent central add action available from every page.
4. **งบประมาณ** — Cash, Card and category budgets.
5. **สินทรัพย์** — assets, liabilities and net worth.

Settings, backup, restore, data audit and advanced options live under a secondary settings area, not the primary navigation.

## 4. Core UX requirements
### Home
Show only the most useful information first: monthly income, expense, cash/bank spending, card spending, budget remaining and recorded net worth. Every figure must have a clear label and period. Plan and actual must never share an unlabeled number.

### Add transaction
Keep the common flow short:
1. Choose type.
2. Enter amount.
3. Choose category and payment account/method.
4. Save.

Date defaults to today. Notes and advanced fields are optional. Remember recent category/account choices without silently changing transaction meaning.

### Transaction list
Group by date; show title, category, date, payment method/account and amount. Provide search and simple filters: all, income, cash/bank expense, card expense, card payment, saving/investment, transfer. Editing must preserve the original transaction ID. Deletion should be soft-delete/void with confirmation and recoverability.

### Budget
Display separate cards for:
- Cash/bank budget vs actual vs remaining.
- Credit-card spending budget vs actual vs remaining.
- Category budgets with payment method allocation where applicable.

Actuals must be derived from eligible actual transactions, not manually entered again. If aggregate channel caps and category budgets coexist, the specification must explicitly define whether aggregate caps are limits or category-sum totals; never add the two together.

### Assets
Show asset total, liability total and net worth. Allow simple manual valuation updates. Advanced holdings (units, cost basis, market price, valuation history) are optional details, not required for basic use.

## 5. Transaction model
Required fields:
- `id`: stable unique identifier.
- `date`: local calendar date `YYYY-MM-DD`.
- `type`: `income | expense | card_payment | investment | transfer` (legacy `payment` and `invest` map during migration).
- `amount`: positive decimal amount; currency is THB unless explicitly supported otherwise.
- `category`: human-readable category.
- `status`: `actual | pending | void | test`.
- `accountId`: account affected by the transaction.
- `paymentMethod`: `cash | bank | card | other`, where applicable.
- `note`: optional.
- `createdAt`, `updatedAt`: timestamps where available.

Do not infer missing account, status or method values during migration without a documented rule. Preserve original raw fields in migration metadata where mapping is uncertain.

## 6. Accounting rules (single shared Financial Engine)
- Income increases the selected cash/bank account and is income.
- Expense paid by cash/bank decreases that account and counts as expense; it contributes to Cash/Bank actual.
- Expense paid by credit card increases card liability and counts as expense; it contributes to Card actual, not cash outflow at purchase time.
- Card payment decreases cash/bank and decreases card liability. It is **not** a second expense and must not count toward Cash expense budget.
- Investment/saving moves value from cash/bank to an asset/investment account. It is not consumption expense. Asset-side representation must avoid double counting.
- Transfer between accounts owned by the user is not income or expense. It changes the two account balances in opposite directions.
- Pending, void and test transactions are excluded from actual financial totals by default. Test transactions may be shown in a clearly separated test view.
- All screens, charts, budget summaries and exports must use the same shared calculation functions.

## 7. Budget definitions
- `cashActual`: sum of eligible actual expenses paid from configured cash/bank accounts for the selected month.
- `cardActual`: sum of eligible actual expenses charged to credit cards for the selected month.
- `cashRemaining = cashBudget - cashActual`.
- `cardRemaining = cardBudget - cardActual`.
- Category actual is filtered by category and actual payment source.
- Card payment is excluded from expense actuals; it is a liability settlement.
- A budget is a plan/limit, never an actual transaction.

## 8. Data and architecture
Recommended modules:
- `domain/transactions` — validation and transaction rules.
- `domain/accounts` — account balances and transfers.
- `domain/budget` — plan vs actual calculations.
- `domain/cashflow` — actual cash movement and forecast.
- `domain/portfolio` — assets and liabilities.
- `data/storage` — versioned persistence and backup.
- `data/migrations` — pure, repeatable migrations.
- `ui/pages` and `ui/components` — presentation only.

Avoid keeping all domain logic, markup and styling in one large `index.html`. Use a single source of truth for calculations.

## 9. Data safety requirements
- Never clear or replace the V2 storage key during initial V3 launch.
- Export a raw V2 backup before migration; preserve it unchanged.
- Migrate into a separate V3 key/database first.
- Migration must be deterministic and safe to rerun; never mutate the source object.
- Keep stable IDs; record source schema/version and migration timestamp.
- Show a preview: counts, totals by type/method/month, unmapped records and warnings.
- Require explicit user confirmation before switching the app to V3 data.
- Keep rollback path to V2 and retain pre-migration backup.
- Restore must validate schema, file integrity and duplicate IDs before writing.
- No automatic cloud sync unless explicitly designed, consented and secured.

## 10. Accessibility and usability
- Minimum touch target 44×44 CSS px.
- Body text comfortably readable on iPhone; avoid tiny metadata.
- Strong contrast; do not communicate income/expense only by color.
- Every icon-only button has an accessible label.
- Numeric inputs use decimal keyboard and validate positive values.
- Empty states explain the next action.
- Confirm destructive actions; provide undo/recovery where possible.
- Keep common add flow to one screen or a short bottom sheet.

## 11. Out of scope for Balanced release
Defer AI-generated financial advice, automated bank connections, automatic market pricing, complex tax calculations, multi-currency accounting, and elaborate scoring systems. These add complexity and data dependencies before core correctness is proven.

## 12. Release gates
Do not release until all acceptance tests pass, migration parity is demonstrated against a real user backup, restore has been tested on a separate browser profile/device, and the user has confirmed the V3 preview matches V2 data.
