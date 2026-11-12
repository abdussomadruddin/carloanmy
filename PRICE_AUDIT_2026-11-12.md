# Vehicle Audit: 12 November 2026

## Scope and Decision

12 supported brands, 98 existing model groups and 221 catalog selections were inventoried. 99 distinct existing source URLs were attempted. Retrieval and numerical presence are NOT equivalent to variant-level verification. This report does not certify that every currently sold Malaysian vehicle is included or every price is newly confirmed.

No verified base-price or lineup change was established in the readable official evidence. Existing prices, model names, checkedAt dates, registration classes and unresolved advisories are retained. No speculative launch prices were added.

## Change Summary (Prepared Before Application Edits)

| Brand | Model | Variant / YOM | Current default on 12 Nov | New verified value | Source / date | Reason |
| --- | --- | --- | --- | --- | --- | --- |
| Chery | Omoda E5 | 150kW / 2026 | RM0 (expired snapshot) | RM38,178 price difference | https://www.chery.my/promotion/ ; observed 12 Nov 2026, no published end date | Exact promotion RM108,800 vs existing official retail RM146,978; no gifts monetised |
| Chery | Omoda E5 | 150kW / 2025 | RM0 (expired snapshot) | RM47,178 price difference | Same official page / observation date | Exact promotion RM99,800 vs existing official retail RM146,978 |

New entries are valid only on the observation date, 12 Nov 2026. This does NOT establish campaign validity through 30 November. Historical September entries are preserved. Unknown model year receives no default. Retail/OTR remains unchanged; promotional price is not substituted for retail.

## Coverage and Manual Review

| Brand | Model groups / selections | Findings and limits |
| --- | --- | --- |
| Proton | 11 / 30 | Existing published lists inspected; no confirmed change. November promotion is up-to cash/trade-in/bonus, not universal. Upcoming S70 RS announcement is not a priced variant. e.MAS launch eligibility not automatically renewed. |
| Perodua | 8 / 30 | Non-legacy Peninsular calculator table inspected for 28 ICE selections. QV-E PDF URL returned an HTML app shell, not a price list: both EV selections remain unverified. Battery rental remains separate. |
| Honda | 9 / 24 | Current pricing pages inspected; included prices match. November rewards combine cash, services, eligibility and selected stocks: no universal rebate inferred. |
| Toyota | 21 / 42 | Existing regional price lists retrieved and inspected; no confirmed change. Company Commercial Hiace exception preserved. Dynamic monthly-promotion page incomplete. |
| Jaecoo | 5 / 7 | Existing price lists inspected using text/OCR. Affiliate incentives are conditional; November campaign amount/variant eligibility needs further review. |
| OMODA | 2 / 3 | Existing price lists inspected using text/OCR. No new universal rebate confirmed. |
| Chery | 8 / 10 | Existing retail tables inspected; no base-price change established. E5 exact YOM promotions reverified today. Other from-price and cash/service alternatives excluded from universal defaults. |
| Jetour | 5 / 8 | Existing price lists inspected using text/OCR; no confirmed change. T1 remains Estimated; T2 i-DM regional conflict remains unresolved. New campaigns not fully revalidated. |
| Mitsubishi | 4 / 14 | Existing price lists inspected; November Xforce/XPANDER cash and warranty/service alternatives are not universal rebates. Triton promo eligibility not fully revalidated. |
| Mazda | 10 / 29 | All eight unique source URLs failed full retrieval. All 29 selections retained without a new verification stamp. Model navigation alone does not prove all variants/prices. |
| GWM | 8 / 9 | Seven model groups' lists inspected using text/OCR; TANK 300 HEV source failed (one selection). ORA 5 HEV interest page has no confirmed local price; excluded. Dynamic offers page incomplete. |
| BYD | 7 / 15 | Six groups' lists inspected using text/OCR. ATTO 3 Drive link returns HTML rather than readable PDF (three selections). Year-end selected-CBU/up-to savings not universal. |

At least 35 selections lack complete current source retrieval: Mazda 29, ATTO 3 three, TANK 300 HEV one, QV-E two. Additional semantic caveats remain for Jetour T1/T2 i-DM. Successful retrieval or a number match does not resolve those caveats. Full all-variant completeness and all campaign eligibility remain review work, not a completed guarantee.

## Official Campaign / Launch Sources

- Proton: https://www.proton.com/offers/current-promotion/ (campaign through 30 Nov 2026; up-to package)
- S70 RS: https://www.proton.com/happenings/2026/november/malaysias-sporty-sedan-receives-a-bold-new-identity (5 Nov 2026; upcoming identity, not a price list)
- Perodua: https://www.perodua.com.my/ and the catalog calculator URL in the inventory
- Honda: https://www.honda.com.my/happening/ (1-30 Nov 2026; conditional rewards)
- Toyota: https://www.toyota.com.my/en/price-and-model-tools/price-list.html and https://www.toyota.com.my/en/promotions/monthly-promo.html
- OMODA/JAECOO: https://www.omodajaecoo.com.my/november-sales
- Chery: https://www.chery.my/promotion/ (undated, observed 12 Nov 2026)
- Mitsubishi: https://www.mitsubishi-motors.com.my/promotion/book-a-xforce-deal/ and https://www.mitsubishi-motors.com.my/promotion/book-a-new-xpander-deal/ (1-30 Nov 2026, MY2026)
- Mazda: https://mazda.com.my/ (navigation checked; PDF verification blocked)
- GWM: https://www.gwm.com.my/en/models and https://www.gwm.com.my/en/deal
- BYD: https://byd.simemotors.my/blog/byd-year-end-deal-2026.html (published 12 Oct 2026; selected CBU stocks)

Source effective dates remain the published catalog dates; an observation date is not a newly published manufacturer price date. No new accounts, backend schema changes, announcements or test pushes are part of this audit.

## Validation and Release

- PASS: `node tests/catalog.cjs`, including the two November E5 amounts, unknown-year exclusion, no promotion before/after the observation day, unchanged E5 retail and no universal Cross rebate.
- PASS: syntax checks for `catalog.js`, `rebates.js` and `tests/catalog.cjs`; `git diff --check`.
- Initial workspace run failed the manual rebate assertion at `tests/calculator.cjs:188` (7000 instead of 1234). A subsequent run passed the calculator but hit an immediate Escape/modal assertion in the mobile test; the standalone mobile rerun passed. API tests also stalled loading the workspace's existing ExcelJS dependency. No application or test workaround was added for those failures.
- PASS on release rerun: the complete `npm test` chain in a clean clone of `ce12877`, with only these three changed files and dependencies freshly installed by `npm ci --ignore-scripts`. All 38 API tests, SQL/security tests, calculator/mobile/admin, comparison/profile, case/appointment, realtime/startup and usage/retention suites completed successfully.
- PASS: `npm run test:vercel-efficiency`; separate browser check for E5 YOM 2025/2026 amounts, unchanged retail and expiry the following day; historical-offer comparison confirms only two dated E5 entries added.
- No general application build, typecheck or lint scripts are configured in `package.json`. `build:icons` exists but is unrelated to this data-only change and was not run.
- Release authorized by the user after the audit. Use the clean release clone because fetching in the original checkout fails on its pre-existing corrupt `refs/heads/main 2`; preserve original refs and unrelated files. Commit/push only the rebate registry, related catalog tests and this report. Verify production readiness, deployed commit and live files after deployment; command dispatch alone is not verification.
- Scoped application diff: E5 dated offers and Chery audit note only. Base prices, models, loan calculations, UI, insurance/deposit, WhatsApp, authentication, Supabase and notification code unchanged. Pre-existing untracked icon files preserved.

## Existing Catalog Inventory / Source Retrieval

These are the existing 221 selections, NOT a certification of all vehicles currently sold. Amounts below are existing OTR excluding insurance, not new price changes. The source URLs allow follow-up review; retrieved means only that the request returned content. In particular QV-E and ATTO 3 returned HTML shells.

| Brand | Model | Variant | Existing OTR RM | Source | Retrieval |
| --- | --- | --- | ---: | --- | --- |
| Proton | NEW S70 1.5 i-GT | Lite | 59800.00 | https://cms-assets.proton.com/proton-cms-blob/media/wzjbgkbt/proton-s70mc2_pm_22092026.pdf | retrieved |
| Proton | NEW S70 1.5 i-GT | Prime | 62800.00 | https://cms-assets.proton.com/proton-cms-blob/media/wzjbgkbt/proton-s70mc2_pm_22092026.pdf | retrieved |
| Proton | S70 Turbo | 1.5TD Premium | 79800.00 | https://cms-assets.proton.com/proton-cms-blob/media/5o1jezwa/proton-s70mc_pm_22092026.pdf | retrieved |
| Proton | S70 Turbo | 1.5TD Flagship | 89800.00 | https://cms-assets.proton.com/proton-cms-blob/media/5o1jezwa/proton-s70mc_pm_22092026.pdf | retrieved |
| Proton | S70 Turbo | 1.5TD Flagship X | 94800.00 | https://cms-assets.proton.com/proton-cms-blob/media/5o1jezwa/proton-s70mc_pm_22092026.pdf | retrieved |
| Proton | Persona | 1.6 Standard CVT | 47800.00 | https://cms-assets.proton.com/proton-cms-blob/media/5lifygov/pm-persona-standard.pdf | retrieved |
| Proton | Persona | 1.6 Executive CVT | 53300.00 | https://cms-assets.proton.com/proton-cms-blob/media/jewb1kp0/pm-persona-executive.pdf | retrieved |
| Proton | Persona | 1.6 Premium CVT | 58300.00 | https://cms-assets.proton.com/proton-cms-blob/media/dwslx0px/pm-persona-premium.pdf | retrieved |
| Proton | Iriz | 1.6 Executive CVT | 50300.00 | https://cms-assets.proton.com/proton-cms-blob/media/5rxbyokc/pm-iriz-executive.pdf | retrieved |
| Proton | Iriz | 1.3 Standard CVT | 42800.00 | https://cms-assets.proton.com/proton-cms-blob/media/ohdf145c/pm-iriz-standard.pdf | retrieved |
| Proton | All New Saga | 1.5 Standard | 38990.00 | https://cms-assets.proton.com/proton-cms-blob/media/ip4lyxes/all-new-proton-saga-pricelist_pm.pdf | retrieved |
| Proton | All New Saga | 1.5 Executive | 44990.00 | https://cms-assets.proton.com/proton-cms-blob/media/ip4lyxes/all-new-proton-saga-pricelist_pm.pdf | retrieved |
| Proton | All New Saga | 1.5 Premium | 49990.00 | https://cms-assets.proton.com/proton-cms-blob/media/ip4lyxes/all-new-proton-saga-pricelist_pm.pdf | retrieved |
| Proton | X70 | 1.5TD Executive | 106800.00 | https://cms-assets.proton.com/proton-cms-blob/media/y52ki4nr/pm_pricelist-2026-proton-x70-28-jan.pdf | retrieved |
| Proton | X70 | 1.5TD Premium | 119800.00 | https://cms-assets.proton.com/proton-cms-blob/media/y52ki4nr/pm_pricelist-2026-proton-x70-28-jan.pdf | retrieved |
| Proton | All New X50 | 1.5TD Executive | 89800.00 | https://cms-assets.proton.com/proton-cms-blob/media/mi4dqgcv/all-new-proton-x50-pricelist_pm.pdf | retrieved |
| Proton | All New X50 | 1.5TD Premium | 101800.00 | https://cms-assets.proton.com/proton-cms-blob/media/mi4dqgcv/all-new-proton-x50-pricelist_pm.pdf | retrieved |
| Proton | All New X50 | 1.5TD Flagship | 113300.00 | https://cms-assets.proton.com/proton-cms-blob/media/mi4dqgcv/all-new-proton-x50-pricelist_pm.pdf | retrieved |
| Proton | Iriz | 1.6 Active CVT | 57300.00 | https://cms-assets.proton.com/proton-cms-blob/media/aejax1dj/pm-iriz-active.pdf | retrieved |
| Proton | X90 | 1.5TD Lite | 106800.00 | https://cms-assets.proton.com/proton-cms-blob/media/lzlh4qil/pm_pricelist-2026-proton-x90-11-mar.pdf | retrieved |
| Proton | X90 | 1.5TD Prime | 116800.00 | https://cms-assets.proton.com/proton-cms-blob/media/lzlh4qil/pm_pricelist-2026-proton-x90-11-mar.pdf | retrieved |
| Proton | X90 | 1.5TD Prime X | 122800.00 | https://cms-assets.proton.com/proton-cms-blob/media/lzlh4qil/pm_pricelist-2026-proton-x90-11-mar.pdf | retrieved |
| Proton | e.MAS 5 | Prime | 59800.00 | https://emas.proton.com/wp-content/uploads/2026/08/PROTON-eMAS-5-Price-List-Peninsular-Malaysia.pdf | retrieved |
| Proton | e.MAS 5 | Premium | 72800.00 | https://emas.proton.com/wp-content/uploads/2026/08/PROTON-eMAS-5-Price-List-Peninsular-Malaysia.pdf | retrieved |
| Proton | e.MAS 7 PHEV | Prime | 109800.00 | https://emas.proton.com/wp-content/uploads/2026/08/PROTON-e.MAS-7-PHEV-Price-List-Peninsular-Malaysia.pdf | retrieved |
| Proton | e.MAS 7 PHEV | Premium | 123800.00 | https://emas.proton.com/wp-content/uploads/2026/08/PROTON-e.MAS-7-PHEV-Price-List-Peninsular-Malaysia.pdf | retrieved |
| Proton | e.MAS 7 PHEV | Premium Plus | 129800.00 | https://emas.proton.com/wp-content/uploads/2026/08/PROTON-e.MAS-7-PHEV-Price-List-Peninsular-Malaysia.pdf | retrieved |
| Perodua | Axia | 1.0L E (5MT) | 22000.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Axia | 1.0L G (D-CVT) | 33900.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Axia | 1.0L X (D-CVT) | 38500.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Axia | 1.0L SE (D-CVT) | 43000.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Axia | 1.0L AV (D-CVT) | 49000.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Bezza | 1.0 G Manual | 34580.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Bezza | 1.0 G Auto | 36580.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Bezza | 1.3 X Auto | 43980.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Bezza | 1.3 AV Auto | 49980.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Myvi | 1.3L G CVT (Without PSDA) | 46500.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Myvi | 1.3L G CVT (With PSDA) | 48500.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Myvi | 1.5L X CVT | 50900.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Myvi | 1.5L H CVT | 54900.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Myvi | 1.5L AV CVT | 59900.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Ativa | 1.0L X Turbo CVT - Metallic | 62500.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Ativa | 1.0L H Turbo CVT - Metallic | 67300.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Ativa | 1.0L H Turbo CVT - Special Metallic | 67800.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Ativa | 1.0L AV Turbo CVT - Metallic | 72600.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Ativa | 1.0L AV Turbo CVT - Special Metallic | 73100.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Ativa | 1.0L AV Turbo CVT - 2 Tone Special Metallic | 73400.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Alza | 1.5L X D-CVT | 62500.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Alza | 1.5L H D-CVT | 68000.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Alza | 1.5L AV D-CVT | 75500.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Aruz | 1.5 X Auto | 68900.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Aruz | 1.5 AV Auto | 73900.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Traz | 1.5 X D-CVT - Metallic / Solid | 76100.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Traz | 1.5 H D-CVT - Metallic / Solid | 81100.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Perodua | Traz | 1.5 H D-CVT - 2-Tone Metallic | 82000.00 | https://www.perodua.com.my/loan-calculator | retrieved |
| Proton | e.MAS 7 | Prime | 103800.00 | https://emas.proton.com/wp-content/uploads/2026/06/PROTON-e.MAS-7-Price-List-Peninsular-Malaysia.pdf | retrieved |
| Proton | e.MAS 7 | Premium | 119800.00 | https://emas.proton.com/wp-content/uploads/2026/06/PROTON-e.MAS-7-Price-List-Peninsular-Malaysia.pdf | retrieved |
| Proton | e.MAS 7 | Premium Plus | 125800.00 | https://emas.proton.com/wp-content/uploads/2026/06/PROTON-e.MAS-7-Price-List-Peninsular-Malaysia.pdf | retrieved |
| Honda | City | 1.5L E | 89900.00 | https://www.honda.com.my/model/city/pricing | retrieved |
| Honda | City | 1.5L V | 94900.00 | https://www.honda.com.my/model/city/pricing | retrieved |
| Honda | City | 1.5L RS | 99900.00 | https://www.honda.com.my/model/city/pricing | retrieved |
| Honda | City | 1.5L e:HEV RS | 111900.00 | https://www.honda.com.my/model/city/pricing | retrieved |
| Perodua | QV-E | Battery-as-a-Service (BaaS) | 69999.00 | https://ev.perodua.com.my/assets/Peninsular_Malaysia_New_QV-E_Price_list-DpT2PuSS.pdf | retrieved |
| Perodua | QV-E | Full Purchase (Battery Included) | 93999.00 | https://ev.perodua.com.my/assets/Peninsular_Malaysia_New_QV-E_Price_list-DpT2PuSS.pdf | retrieved |
| Honda | City Hatchback | 1.5L V | 95900.00 | https://www.honda.com.my/model/city-hatchback/pricing | retrieved |
| Honda | City Hatchback | 1.5L RS | 100900.00 | https://www.honda.com.my/model/city-hatchback/pricing | retrieved |
| Honda | City Hatchback | 1.5L e:HEV RS | 112900.00 | https://www.honda.com.my/model/city-hatchback/pricing | retrieved |
| Honda | Civic | 1.5L E | 133900.00 | https://www.honda.com.my/model/civic/pricing | retrieved |
| Honda | Civic | 1.5L V | 144900.00 | https://www.honda.com.my/model/civic/pricing | retrieved |
| Honda | Civic | 1.5L RS | 149900.00 | https://www.honda.com.my/model/civic/pricing | retrieved |
| Honda | Civic | 2.0L e:HEV RS | 167900.00 | https://www.honda.com.my/model/civic/pricing | retrieved |
| Honda | CR-V | 2.0L e:HEV E | 178200.00 | https://www.honda.com.my/model/crv/pricing | retrieved |
| Honda | CR-V | 1.5L V | 181900.00 | https://www.honda.com.my/model/crv/pricing | retrieved |
| Honda | CR-V | 2.0L e:HEV RS | 195900.00 | https://www.honda.com.my/model/crv/pricing | retrieved |
| Honda | HR-V | 1.5L S | 115900.00 | https://www.honda.com.my/model/hrv/pricing | retrieved |
| Honda | HR-V | 1.5L T E | 130900.00 | https://www.honda.com.my/model/hrv/pricing | retrieved |
| Honda | HR-V | 1.5L T V | 137900.00 | https://www.honda.com.my/model/hrv/pricing | retrieved |
| Honda | HR-V | 1.5L e:HEV RS | 143900.00 | https://www.honda.com.my/model/hrv/pricing | retrieved |
| Honda | WR-V | 1.5L E | 94900.00 | https://www.honda.com.my/model/wr-v/pricing | retrieved |
| Honda | WR-V | 1.5L V | 98900.00 | https://www.honda.com.my/model/wr-v/pricing | retrieved |
| Honda | WR-V | 1.5L RS | 104900.00 | https://www.honda.com.my/model/wr-v/pricing | retrieved |
| Honda | Civic Type R | 2.0L VTEC Turbo 6MT | 399900.00 | https://www.honda.com.my/model/type-r/pricing | retrieved |
| Toyota | Yaris | 1.5E AT | 88000.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/yaris/july-2026/1.0-pm(ip)-yaris-price-list.pdf | retrieved |
| Toyota | Yaris | 1.5G AT | 91600.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/yaris/july-2026/1.0-pm(ip)-yaris-price-list.pdf | retrieved |
| Toyota | Vios | 1.5E AT | 90600.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/vios-hev/july-2026/1.0-pm(ip)-vios.pdf | retrieved |
| Toyota | Vios | 1.5G AT | 96600.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/vios-hev/july-2026/1.0-pm(ip)-vios.pdf | retrieved |
| Toyota | Vios | 1.5 HEV AT | 103900.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/vios-hev/july-2026/1.0-pm(ip)-vios.pdf | retrieved |
| Toyota | Vios | 1.5 HEV GR-S AT | 109900.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/vios-hev/july-2026/1.0-pm(ip)-vios.pdf | retrieved |
| Toyota | Yaris Cross | 1.5S | 99900.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/toyota-yaris-cros-and-hev/july-2026/1.0-pm(ip)-yaris-cross.pdf | retrieved |
| Toyota | Yaris Cross | 1.5S HEV | 109900.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/toyota-yaris-cros-and-hev/july-2026/1.0-pm(ip)-yaris-cross.pdf | retrieved |
| Honda | e:N1 | EV | 150060.00 | https://www.honda.com.my/model/en1/pricing | retrieved |
| Honda | Prelude | 2.0L e:HEV | 278000.00 | https://www.honda.com.my/model/prelude/pricing | retrieved |
| Toyota | Veloz | 1.5 AT | 95000.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/veloz/july-2026/1.0-pm-veloz-price-list.pdf | retrieved |
| Toyota | Camry | 2.5V AT | 221800.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/camry-hev-and-ice/july-2026/1.0-pm-(ipte)-camry.pdf | retrieved |
| Toyota | Camry | 2.5 HEV | 248800.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/camry-hev-and-ice/july-2026/1.0-pm-(ipte)-camry.pdf | retrieved |
| Toyota | Corolla | 1.8G AT | 144800.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/corolla/july-2026/1.0-pm-(ipte)-corolla.pdf | retrieved |
| Toyota | Corolla | 1.8 GR Sport AT | 149800.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/corolla/july-2026/1.0-pm-(ipte)-corolla.pdf | retrieved |
| Toyota | Innova Zenix | 2.0V | 165000.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/zenix/july-2026/1.0-pm-(ipte)-innova-zenix.pdf | retrieved |
| Toyota | Innova Zenix | 2.0 HEV | 202000.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/zenix/july-2026/1.0-pm-(ipte)-innova-zenix.pdf | retrieved |
| Toyota | Harrier | 2.5 HEV | 289000.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/harrier-hev/february-2026/1.0-pm-harrier-hev-price-list.pdf | retrieved |
| Toyota | Fortuner | 2.4 AT 4x4 | 195880.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/fortuner/july-2026/v4/1.0-pm-(ipte)-fortuner-price-list.pdf | retrieved |
| Toyota | Fortuner | 2.8 VRZ AT 4x4 | 241880.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/fortuner/july-2026/v4/1.0-pm-(ipte)-fortuner-price-list.pdf | retrieved |
| Toyota | Fortuner | 2.7 SRZ AT 4x4 | 202880.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/fortuner/july-2026/v4/1.0-pm-(ipte)-fortuner-price-list.pdf | retrieved |
| Toyota | Hilux | Single Cab 2.4 MT 4x4 | 104880.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/hilux/july-2026/v3/1.0-pm-(ipte)-hilux-price-list.pdf | retrieved |
| Toyota | Hilux | Double Cab 2.4E MT 4x4 | 117880.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/hilux/july-2026/v3/1.0-pm-(ipte)-hilux-price-list.pdf | retrieved |
| Toyota | Hilux | Double Cab 2.4E AT 4x4 | 119880.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/hilux/july-2026/v3/1.0-pm-(ipte)-hilux-price-list.pdf | retrieved |
| Toyota | Hilux | Double Cab 2.4V AT 4x4 | 149580.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/hilux/july-2026/v3/1.0-pm-(ipte)-hilux-price-list.pdf | retrieved |
| Toyota | Hilux | Double Cab 2.8 Rogue AT 4x4 | 163080.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/hilux/july-2026/v3/1.0-pm-(ipte)-hilux-price-list.pdf | retrieved |
| Toyota | Hilux | Double Cab 2.8 GR-S AT 4x4 | 173280.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/hilux/july-2026/v3/1.0-pm-(ipte)-hilux-price-list.pdf | retrieved |
| Toyota | Corolla Cross | 1.8V AT | 133800.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/corolla-cross/july-2026/v2/1.0-pm(ip)-corolla-cross-price-list.pdf | retrieved |
| Toyota | Corolla Cross | 1.8 HEV AT | 140800.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/corolla-cross/july-2026/v2/1.0-pm(ip)-corolla-cross-price-list.pdf | retrieved |
| Toyota | Corolla Cross | 1.8 HEV GR-S AT | 148800.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/corolla-cross/july-2026/v2/1.0-pm(ip)-corolla-cross-price-list.pdf | retrieved |
| Toyota | Alphard | 2.4T AT Executive Lounge | 548000.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/alphard/august-2026/1.0-pm-toyota-alphard-price-list.pdf | retrieved |
| Toyota | Vellfire | 2.5 AT | 448000.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/vellfire/august-2026/1.0-pm-toyota-vellfire-price-list.pdf | retrieved |
| Toyota | Vellfire | 2.5 HEV AT Executive Lounge | 549900.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/vellfire/august-2026/1.0-pm-toyota-vellfire-price-list.pdf | retrieved |
| Toyota | Hilux BEV | Double Cab BEV 4x4 | 226300.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/hilux-bev/march-2026/v2/1.0-pm-(ipte-cpte)-hilux-bev-price-list.pdf | retrieved |
| Toyota | Hiace Panel Van | 3.0D MT | 127800.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/hiace/july-2026/v2/1.0-pm-hiace-pv-price-list.pdf | retrieved |
| Toyota | bZ4X | EV | 220000.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/bz4x/march-2026/1.0-pm-bz4x-price-list.pdf | retrieved |
| Toyota | Hiace SLWB | 2.8D AT Window Van | 172000.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/all-new-hiace/september-2026/v2/1.0-pm-(ipte)(cpte)-hiace-slwb.pdf | retrieved |
| Toyota | GR Corolla | 1.6T MT | 368950.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/gr-corolla/jan-2026/1.0-pm(ip)-gr-corolla-price-list.pdf | retrieved |
| Toyota | GR Corolla | 1.6T AT | 378950.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/gr-corolla/jan-2026/1.0-pm(ip)-gr-corolla-price-list.pdf | retrieved |
| Toyota | Urban Cruiser | EV | 198000.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/urban-cruiser/march-2026/1.0-pm-urban-cruiser-price-list.pdf | retrieved |
| Toyota | GR Yaris | 1.6L MT | 315600.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/gr-yaris/march-2026/1.0-pm(ip)-gr-yaris-price-list.pdf | retrieved |
| Toyota | GR Yaris | 1.6L AT | 325600.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/gr-yaris/march-2026/1.0-pm(ip)-gr-yaris-price-list.pdf | retrieved |
| Jaecoo | J7 | 1.6 TGDI 2WD | 138800.00 | https://www.omodajaecoo.com.my/themes/demo/assets/price-list/J7_pricelist_2WD_PM.pdf | retrieved |
| Jaecoo | J5 EV | 155kW FWD | 118800.00 | https://www.omodajaecoo.com.my/themes/demo/assets/price-list/J5EV-Pricelist-PM.pdf | retrieved |
| Jaecoo | J7 | 1.6 TGDI AWD | 148800.00 | https://www.omodajaecoo.com.my/themes/demo/assets/price-list/J7%20pricelist-AWD-PM.pdf | retrieved |
| Jaecoo | J5 | 1.5 TCI 2WD | 108000.00 | https://www.omodajaecoo.com.my/themes/demo/assets/price-list/J5_pricelist_2WD_PM.pdf | retrieved |
| Toyota | GR86 | 2.4 MT | 296000.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/gr-86/august-2026/1.0-pm(ip)-gr86-26.pdf | retrieved |
| Toyota | GR86 | 2.4 AT | 306000.00 | https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/gr-86/august-2026/1.0-pm(ip)-gr86-26.pdf | retrieved |
| OMODA | C9 | 2.0 TGDI AWD | 188800.00 | https://www.omodajaecoo.com.my/themes/demo/assets/price-list/C9_pricelist_AWD_PM_new.pdf | retrieved |
| Jaecoo | J7 PHEV | 1.5 TGDI SHS-P FWD | 158800.00 | https://www.omodajaecoo.com.my/themes/demo/assets/price-list/J7_PHEV_Pricelist_PM_August.pdf | retrieved |
| OMODA | C9 PHEV | 1.5T SHS-P 3 DHT AWD | 208800.00 | https://www.omodajaecoo.com.my/themes/demo/assets/price-list/C9_PHEV_Pricelist_PM_August.pdf | retrieved |
| OMODA | C9 | 2.0 TGDI 2WD | 168800.00 | https://www.omodajaecoo.com.my/themes/demo/assets/price-list/C9_pricelist_2WD_PM.pdf | retrieved |
| Jaecoo | J8 | 2.0 TGDI AWD | 198800.00 | https://www.omodajaecoo.com.my/themes/demo/assets/price-list/J8_AWD_Price_List.pdf | retrieved |
| Jaecoo | J8 | 2.0 TGDI 2WD | 178800.00 | https://www.omodajaecoo.com.my/themes/demo/assets/price-list/J8_2WD_Price_List.pdf | retrieved |
| Chery | Tiggo 7 Pro | 1.6 TGDI | 123800.00 | https://www.chery.my/wp-content/uploads/2025/01/T7P_PM_Pricelist_22122024.pdf | retrieved |
| Chery | Tiggo 8 | 1.6 TGDI | 129800.00 | https://www.chery.my/wp-content/uploads/2026/01/CHERY-TIGGO-8_PM-Pricelist.pdf | retrieved |
| Chery | Tiggo Cross | 1.5 Turbo | 88800.00 | https://www.chery.my/wp-content/uploads/2026/10/PM_Tiggo_Cross_Pricelist_070102026_FA.pdf | retrieved |
| Chery | Tiggo Cross | 1.5 Hybrid CSH | 99800.00 | https://www.chery.my/wp-content/uploads/2026/10/PM_Tiggo_Cross_Pricelist_070102026_FA.pdf | retrieved |
| Chery | Tiggo Cross | 1.5 Turbo Sport Edition | 91800.00 | https://www.chery.my/wp-content/uploads/2026/10/PM_Tiggo_Cross_Pricelist_070102026_FA.pdf | retrieved |
| Chery | Chery O5 | 1.5 Turbo | 116800.00 | https://www.chery.my/wp-content/uploads/2025/09/CHERY.MY_Chery-O5-Pricelist_PM.pdf | retrieved |
| Chery | Omoda E5 | 150kW | 146978.00 | https://www.chery.my/wp-content/uploads/2026/01/Omoda-E5_PM_-Pricelist_-01012026.pdf | retrieved |
| Chery | Tiggo 7 PHEV | 1.5 TGDI + DHT CSH | 129800.00 | https://www.chery.my/wp-content/uploads/2025/10/PM_Tiggo-7-Phev-Pricelist.pdf | retrieved |
| Jetour | T1 | 1.5 TGDI 2WD | 130200.00 | https://jetour.com.my/models/t1/assets/files/t1/T1%20Est%20Price%20List%20PM%2022072026.pdf | retrieved |
| Jetour | T1 | 2.0 TGDI XWD | 147669.20 | https://jetour.com.my/models/t1/assets/files/t1/T1%20Est%20Price%20List%20PM%2022072026.pdf | retrieved |
| Chery | Tiggo 8 PHEV | 1.5 TGDI + DHT CSH | 159800.00 | https://www.chery.my/wp-content/uploads/2025/10/PM_Tiggo-8-Phev-Pricelist.pdf | retrieved |
| Chery | Tiggo 9 | 2.0 TGDI 7DCT AWD | 179800.00 | https://www.chery.my/wp-content/uploads/2026/06/CHERY.MY_Tiggo-9-PM-Pricelist_2026.pdf | retrieved |
| Jetour | T2 i-DM | 1.5TD i-DM FWD | 163200.00 | https://jetour.com.my/models/t2-phev/assets/temp/JETOUR%20T2%20i-DM%20Price%20List%20(Peninsular%20Malaysia).pdf | retrieved |
| Jetour | T2 | 2.0 TGDI XWD | 157669.20 | https://jetour.com.my/models/t2/index_files/models/wp-content/uploads/2026/03/JETOUR0041-Jetour-T2-Flyer_A4_Vertical.pdf | retrieved |
| Mitsubishi | Xforce | 1.5 Urban CVT | 109980.00 | https://www.mitsubishi-motors.com.my/wp-content/uploads/pricelist/xforce-pricelist-pm.pdf | retrieved |
| Mitsubishi | Xforce | 1.5 Ultimate CVT | 119980.00 | https://www.mitsubishi-motors.com.my/wp-content/uploads/pricelist/xforce-pricelist-pm.pdf | retrieved |
| Jetour | Dashing | 1.5 TCI Comfort | 110200.00 | https://jetour.com.my/models/dashing/index_files/models/wp-content/uploads/2026/01/JETOUR0005-Jetour-Dashing-Spec-Flyer-A4-Vertical-Peninsular.pdf | retrieved |
| Jetour | Dashing | 1.5 TCI Prime | 117200.00 | https://jetour.com.my/models/dashing/index_files/models/wp-content/uploads/2026/01/JETOUR0005-Jetour-Dashing-Spec-Flyer-A4-Vertical-Peninsular.pdf | retrieved |
| Mitsubishi | Triton Single Cab | 2.4 6AT 4x4 | 107980.00 | https://www.mitsubishi-motors.com.my/wp-content/uploads/pricelist/triton-single-cab-at-pricelist-pm.pdf | retrieved |
| Mitsubishi | XPANDER | 1.5 4AT | 99980.00 | https://www.mitsubishi-motors.com.my/wp-content/uploads/pricelist/xpander-pricelist-pm.pdf | retrieved |
| Mitsubishi | XPANDER | 1.5 Plus 4AT | 109980.00 | https://www.mitsubishi-motors.com.my/wp-content/uploads/pricelist/xpander-pricelist-pm.pdf | retrieved |
| Mitsubishi | Triton | 2.4 Athlete Championship Edition 6AT 4x4 | 169980.00 | https://www.mitsubishi-motors.com.my/wp-content/uploads/pricelist/triton-championship-edition-pricelist-pm.pdf | retrieved |
| Mitsubishi | Triton | 2.4 AT Premium Championship Edition 4x4 | 155980.00 | https://www.mitsubishi-motors.com.my/wp-content/uploads/pricelist/triton-championship-edition-pricelist-pm.pdf | retrieved |
| Jetour | VT9 | 1.5 TCI Comfort | 119200.00 | https://jetour.com.my/models/vt9/index_files/models/wp-content/uploads/2026/01/JETOUR0008-JETOUR-VT9-POSM_Spec-Sheet-Flyer_A4_Peninsular_Malaysia_Jan2026.pdf | retrieved |
| Jetour | VT9 | 1.5 TCI Prime | 124200.00 | https://jetour.com.my/models/vt9/index_files/models/wp-content/uploads/2026/01/JETOUR0008-JETOUR-VT9-POSM_Spec-Sheet-Flyer_A4_Peninsular_Malaysia_Jan2026.pdf | retrieved |
| Mitsubishi | Triton | 2.4 Athlete Enhanced 6AT 4x4 | 159980.00 | https://www.mitsubishi-motors.com.my/wp-content/uploads/pricelist/triton-pricelist-pm.pdf | retrieved |
| Mitsubishi | Triton | 2.4 AT Premium 4x4 | 145980.00 | https://www.mitsubishi-motors.com.my/wp-content/uploads/pricelist/triton-pricelist-pm.pdf | retrieved |
| Mitsubishi | Triton | 2.4 AT GL 4x4 | 116980.00 | https://www.mitsubishi-motors.com.my/wp-content/uploads/pricelist/triton-pricelist-pm.pdf | retrieved |
| Mitsubishi | Triton | 2.4 MT GL 4x4 | 114980.00 | https://www.mitsubishi-motors.com.my/wp-content/uploads/pricelist/triton-pricelist-pm.pdf | retrieved |
| Mitsubishi | Triton | 2.4 Athlete Before Enhancement 6AT 4x4 | 165980.00 | https://www.mitsubishi-motors.com.my/wp-content/uploads/pricelist/triton-ne-pricelist-pm.pdf | retrieved |
| Mitsubishi | Triton Single Cab | 2.4 6MT 4x4 MY26 | 104980.00 | https://www.mitsubishi-motors.com.my/wp-content/uploads/pricelist/triton-single-cab-mt-pricelist-pm.pdf | retrieved |
| Mitsubishi | Triton Single Cab | 2.4 6MT 4x4 MY25 | 101980.00 | https://www.mitsubishi-motors.com.my/wp-content/uploads/pricelist/triton-single-cab-mt-pricelist-pm.pdf | retrieved |
| Mazda | MX-5 RF | 2.0G Manual | 294154.00 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2025/MazdaMX5_Price(W).pdf | unverified |
| Mazda | MX-5 RF | 2.0G Auto | 296154.00 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2025/MazdaMX5_Price(W).pdf | unverified |
| Mazda | Mazda3 Sedan | 1.5G High Plus | 120620.00 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/Mazda3_Price(W).pdf | unverified |
| Mazda | Mazda3 Sedan | 2.0G High Plus | 166059.00 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/Mazda3_Price(W).pdf | unverified |
| Mazda | Mazda3 Liftback | 1.5G High Plus | 120620.00 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/Mazda3_Price(W).pdf | unverified |
| Mazda | Mazda3 Liftback | 2.0G High Plus | 166059.00 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/Mazda3_Price(W).pdf | unverified |
| Mazda | Mazda3 Liftback | 2.0G Ignite Edition | 175059.00 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/Mazda3_Price(W).pdf | unverified |
| Mazda | CX-8 | 2.5G Mid 2WD | 165360.40 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2025/MazdaCX8_Price(W).pdf | unverified |
| Mazda | CX-8 | 2.5G High 2WD | 171360.40 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2025/MazdaCX8_Price(W).pdf | unverified |
| Mazda | CX-8 | 2.5G High Plus 2WD | 186360.40 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2025/MazdaCX8_Price(W).pdf | unverified |
| Mazda | CX-8 | 2.5G Turbo High Plus AWD | 201360.40 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2025/MazdaCX8_Price(W).pdf | unverified |
| Mazda | CX-8 | 2.2D High Plus 2WD | 193122.80 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2025/MazdaCX8_Price(W).pdf | unverified |
| Mazda | All New CX-5 | 2.5G High CBU | 171510.40 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/MazdaCX5_Price(W).pdf | unverified |
| Mazda | CX-5 CKD | 2.0G Mid 2WD MY26 | 135469.20 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/MazdaCX5_Price(W).pdf | unverified |
| Mazda | CX-5 CKD | 2.0G High 2WD MY26 | 147469.20 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/MazdaCX5_Price(W).pdf | unverified |
| Mazda | CX-5 CKD | 2.5G High 2WD MY26 | 164960.40 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/MazdaCX5_Price(W).pdf | unverified |
| Mazda | CX-5 CKD | 2.5G High 2WD MY25 | 154960.40 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/MazdaCX5_Price(W).pdf | unverified |
| Mazda | CX-5 CKD | 2.5G Turbo High AWD MY25 | 166760.40 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/MazdaCX5_Price(W).pdf | unverified |
| Mazda | CX-80 | 2.5G PHEV AWD | 296610.40 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2025/MazdaCX80_Price(W).pdf | unverified |
| Mazda | BT-50 Double Cab | 3.0D High Plus 6AT 4x4 MY25 | 140418.40 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/Mazda_BT50_Price(W).pdf | unverified |
| Mazda | BT-50 Double Cab | 3.0D High Plus 6AT 4x4 MY26 | 140418.40 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/Mazda_BT50_Price(W).pdf | unverified |
| Mazda | CX-30 | 2.0G Standard 2WD MY25 | 122409.00 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/MazdaCX30_Price(W).pdf | unverified |
| Mazda | CX-30 | 2.0G High 2WD MY26 | 130409.00 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/MazdaCX30_Price(W).pdf | unverified |
| Mazda | CX-30 | 2.0G High Plus 2WD MY26 | 138409.00 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/MazdaCX30_Price(W).pdf | unverified |
| Mazda | CX-30 | 2.0G High Plus Premium 2WD MY26 | 146409.00 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/MazdaCX30_Price(W).pdf | unverified |
| Mazda | CX-60 | 2.5G High 2WD | 200510.40 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/MazdaCX60_Price(W).pdf | unverified |
| Mazda | CX-60 | 3.3G M Hybrid AWD Black / Black | 252872.80 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/MazdaCX60_Price(W).pdf | unverified |
| Mazda | CX-60 | 3.3G M Hybrid AWD Black / Tan | 252872.80 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/MazdaCX60_Price(W).pdf | unverified |
| Mazda | CX-60 | 3.3G M Hybrid AWD Black / Pure White | 252872.80 | https://kentico.mazda.com.my/PriceList/WestMalaysia/2026/MazdaCX60_Price(W).pdf | unverified |
| GWM | TANK 300 | Ultra 2.0 Turbo | 250000.00 | https://www.gwm.com.my/content/dam/gwm/pages/my/en/models/tank-300/tank300-wm.pdf | retrieved |
| GWM | TANK 500 HEV | Black Edition 2.0 Turbo Hybrid | 336800.00 | https://www.gwm.com.my/en/news-list/2025/50-release | retrieved |
| GWM | WEY G9 Hi4 HEV | 2.0T Hi4 HEV | 249800.00 | https://www.gwm.com.my/content/dam/gwm/pages/my/en/models/wey-g9/1014/m4gwm00012_gwm_wey_g9_wm_a4_flyer_1_compressed.pdf | retrieved |
| GWM | WEY G9 Hi4 PHEV | Hi4 Ultra | 269800.00 | https://www.gwm.com.my/content/dam/gwm/pages/my/en/models/wey-g9/1014/m4gwm00012_gwm_wey_g9_wm_a4_flyer_1_compressed.pdf | retrieved |
| BYD | The New SEAL | Premium | 172835.00 | https://byd.simemotors.my/pub/media/wysiwyg/2026-spec-price/BYD_26_NEW_SEAL_Brochure_WM.pdf | retrieved |
| BYD | The New SEAL | Performance | 193465.00 | https://byd.simemotors.my/pub/media/wysiwyg/2026-spec-price/BYD_26_NEW_SEAL_Brochure_WM.pdf | retrieved |
| GWM | HAVAL H6 HEV | Ultra | 139800.00 | https://www.gwm.com.my/content/dam/gwm/pages/my/en/models/haval-h6-hev/gwm_h6_flyer_wm_fa4.pdf | retrieved |
| BYD | ATTO 2 | ATTO 2 | 100820.00 | https://byd.simemotors.my/pub/media/wysiwyg/2026-spec-price/BYD_26_ATTO_2_Brochure_WM.pdf | retrieved |
| BYD | 2026 ATTO 3 | Ultra | 126660.00 | https://drive.google.com/file/d/1Qy3WraoV9PIa4085AiZG-kW7zm6fk0Qh/view | retrieved |
| BYD | 2026 ATTO 3 | Premium | 139835.00 | https://drive.google.com/file/d/1Qy3WraoV9PIa4085AiZG-kW7zm6fk0Qh/view | retrieved |
| BYD | 2026 ATTO 3 | Performance | 151165.00 | https://drive.google.com/file/d/1Qy3WraoV9PIa4085AiZG-kW7zm6fk0Qh/view | retrieved |
| GWM | ORA GOOD CAT | Ultra | 110580.00 | https://www.gwm.com.my/content/dam/gwm/pages/my/en/models/ora-good-cat/ora_flyer_west_malaysia_0326.pdf | retrieved |
| GWM | ORA GOOD CAT GT | Performance | 120620.00 | https://www.gwm.com.my/content/dam/gwm/pages/my/en/models/ora-good-cat/ora_flyer_west_malaysia_0326.pdf | retrieved |
| GWM | TANK 500 HEV | Ultra 2.0 Turbo Hybrid | 328800.00 | https://www.gwm.com.my/content/dam/gwm/pages/my/en/models/tank-500-hev/tank-500-west.pdf | retrieved |
| BYD | SEAL 6 | Dynamic | 100770.00 | https://byd.simemotors.my/pub/media/wysiwyg/2026-spec-price/BYD_26_SEAL_6_Brochure_WM.pdf | retrieved |
| BYD | SEAL 6 | Premium | 116680.00 | https://byd.simemotors.my/pub/media/wysiwyg/2026-spec-price/BYD_26_SEAL_6_Brochure_WM.pdf | retrieved |
| BYD | DOLPHIN | Standard | 100740.00 | https://byd.simemotors.my/pub/media/wysiwyg/2026-spec-price/BYD_26_DOLPHIN_Brochure_WM.pdf | retrieved |
| BYD | DOLPHIN | Extended | 125760.00 | https://byd.simemotors.my/pub/media/wysiwyg/2026-spec-price/BYD_26_DOLPHIN_Brochure_WM.pdf | retrieved |
| GWM | TANK 300 HEV | Ultra 2.0 Turbo Hybrid | 259800.00 | https://www.gwm.com.my/content/dam/gwm/pages/my/en/models/tank-300-hev/west_malaysia_gwm_tank_300_hev_updated.pdf | unverified |
| BYD | M6 | Standard | 110600.00 | https://byd.simemotors.my/pub/media/wysiwyg/2026-spec-price/BYD_26_M6_Brochure_WM.pdf | retrieved |
| BYD | M6 | Extended | 124660.00 | https://byd.simemotors.my/pub/media/wysiwyg/2026-spec-price/BYD_26_M6_Brochure_WM.pdf | retrieved |
| BYD | 2026 SEALION 7 | Dynamic | 164700.00 | https://byd.simemotors.my/pub/media/wysiwyg/2026-spec-price/BYD_26_2026_SEALION_7_Brochure_Final_WM.pdf | retrieved |
| BYD | 2026 SEALION 7 | Premium | 189835.00 | https://byd.simemotors.my/pub/media/wysiwyg/2026-spec-price/BYD_26_2026_SEALION_7_Brochure_Final_WM.pdf | retrieved |
| BYD | 2026 SEALION 7 | Performance | 205465.00 | https://byd.simemotors.my/pub/media/wysiwyg/2026-spec-price/BYD_26_2026_SEALION_7_Brochure_Final_WM.pdf | retrieved |
