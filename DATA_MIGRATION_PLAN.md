# STARK V2 → V3 — Non-destructive Data Migration Plan

## Non-negotiable rule
V2 remains untouched and recoverable. Do not reset Local Storage, rename/delete the current key, or overwrite the existing V2 backup during development.

## Repository baseline observed
- Existing application storage constant in `index.html`: `STORAGE` (the settings UI reports key `stark_command_v3`).
- Existing serialized state declares `version: 3`.
- Existing backup export writes JSON with `appVersion: '4.1'`.
- Existing import validator accepts only `version === 3` and expects `settings`, `months`, `assets`, and `goals`.
- UI title currently contains `STARK Financial OS 5.0`; the separate icon script changes title/branding to V2. These version labels are inconsistent and must be normalized only after compatibility is proven.

## Migration stages
1. **Freeze baseline:** record Git commit SHA and hashes of production files. No edits to V2 app files in this stage.
2. **Device backup:** on the user's actual iPhone/Safari installation, export the app's JSON backup. Store a second copy outside the device. Do not use repository source as a substitute for user data.
3. **Backup validation:** parse JSON; verify schema; count months, transactions, assets and goals; detect duplicate IDs and invalid dates/amounts. Keep original file byte-for-byte.
4. **Migration mapping:** map legacy `payment` → `card_payment` and `invest` → `investment` only in the new V3 copy. Preserve original `type` in `legacyType`. Do not assume every `payment` is a card expense; in the current app it represents card settlement.
5. **Status mapping:** legacy transactions have no explicit TEST/ACTUAL status. Default legacy records to `actual` only after reviewing known test entries. Mark known test transaction(s) as `test` using a reviewed ID/date/amount match; never use amount-only matching if ambiguous.
6. **Account mapping:** legacy methods `cash` and `card` do not identify specific accounts. Create clearly named legacy accounts (e.g. “เงินสด/บัญชีเดิม” and “บัตรเครดิตเดิม”) and retain original method. Do not invent bank names or card identities.
7. **Preview:** compare transaction counts and monthly sums by legacy type, payment method, category and date. Show all unmapped fields and warnings.
8. **Shadow write:** write migrated state to a separate V3 storage namespace/database. Keep V2 key unchanged.
9. **Parity tests:** compare calculated cash/card balances and budgets before/after for months where inputs are sufficiently known. Explain any intentional differences (e.g. excluding test records).
10. **User confirmation:** show preview and require explicit confirmation to activate V3.
11. **Rollback:** provide a clear “กลับไปใช้ข้อมูล V2” recovery path. Never delete V2 after activation.

## Important calculation caveats
- Existing expense logic distinguishes `method === 'card'` from other methods. Do not broaden “cash” to mean every non-card method in the new model; explicitly classify cash/bank/other.
- Existing card settlement (`type: payment`) affects cash and card liability but is excluded from expense totals.
- Existing investment (`type: invest`) is treated separately from consumption expenses.
- The current code supports opening cash/card values and carry-forward logic. Preserve unknown opening balances as unknown; do not silently replace null with zero.
- Existing budget code contains special aggregate rows named “Cash Budget” and “Credit Card Budget” to avoid double-counting category budgets. Preserve this legacy interpretation during import, then offer a clearer V3 budget model with explicit budget scope.

## Rollback criteria
Rollback and keep V2 active if any transaction is missing, any stable ID changes, any unexplained monthly total differs, a restore test fails, or the migrated data cannot be exported back to a validated JSON backup.
