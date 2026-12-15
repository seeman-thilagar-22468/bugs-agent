# Bundles (products in a bundle)

Area: Inventory   Last updated: 2026-12-15 from a verification of ZCRM-1088999

## What it is and where it lives
- Bundles module (left menu). A bundle record has a **Products** related list (left panel "Products N") listing the bundle's products.
- The related list columns: Product Name, Product Code, Product Quantity, List Price, Amount. This is the UI view of the bundle product relations.

## How to do it
1. Bundles > open a bundle.
2. Click "Products N" in the left Related List panel; the list scrolls into view at the bottom of the page.
3. Read Product Quantity, List Price and Amount per row. Assign and Edit buttons sit above the list.

## Fields, options and observed behavior
- 2026-12-15 crm18auto: Amount = Product Quantity x List Price (123 x $12 = $1,476; 13 x $12 = $156); rows with price 0 show $0.00.
- 2026-12-15 crm18auto: the same values show on crm.localzoho.com for the same org.
- 2026-12-15 crm18auto: the Review Process-Review Summary section on a bundle shows a no-permission message for the admin.
- The browser profile can land in a different org after sign-in changes; check the org number in the address.

## Edge cases to test
- [x] Related list shows quantity, price and amount for two bundles (2026-12-15 crm18auto)
- [ ] Assign a new product and check Amount
- [ ] Edit quantity or list price and check Amount
- [ ] Non-admin user

## Quirks and pitfalls
- Clicking the text "Products" on the page can open the Products module; click the related list entry in the left panel by its role.
- The related-list API response cannot be checked in the UI.

## Verification history
| Date | Bug | Instance | Result | What was checked |
|---|---|---|---|---|
| 2026-12-15 | ZCRM-1088999 | crm18auto | Needs human review | Related list fields correct in UI; API response not checkable |

## Open questions
- Does the bundle-product API response carry the same three fields?
