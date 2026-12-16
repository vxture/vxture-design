# Composite components: typography, layout and ownership audit

适用版本：**DS 18.0.0-rc.0**（本地未发布候选）

Date: 2026-12-02. Candidate source changes, not a package release.

## Ownership decision

DS owns reusable presentation, semantic HTML, accessibility and local interaction. Framework owns authentication workflows, account/tenant/resource adaptation, authorization, routes, transport and persistence. Products own credentials, permissions, copy and actual domain data. Composition alone is not a reason to move a component out of DS.

| Component family                                                                                      | Decision                   | Boundary                                                                                                       |
| ----------------------------------------------------------------------------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------- |
| ToggleGroup, SegmentedControl, Combobox, DatePicker, InputGroup, Field, InputOTP                      | DS                         | Generic choices/input, no account verification or network operations                                           |
| Card, FactList, TableTitleCell, DataTable, MetricGrid, plots                                          | DS                         | Caller-supplied rows/series/values; no query, billing or permission decisions                                  |
| ViewHeader, SectionHeader, Section, ViewLayout and slot-only page templates                           | DS                         | Generic heading/layout; no mandated tenant navigation or product route                                         |
| FieldTier, DialogForm, EditableRow, ConfirmDestructive                                                | DS                         | Generic interaction; mutation/validation/confirmation consequences supplied by caller                          |
| UserInfo/TenantInfo, controlled preference/locale rows                                                | DS presentation            | Data and allowed choices supplied by Framework/product                                                         |
| Fixed tenant/user panel recipes, G1–G9 preset, platform legal destinations, legacy preference storage | Framework responsibility   | Existing DS exports remain compatibility surfaces under AF03; migration/removal is not completed in this audit |
| SMS/email/authenticator verification pages                                                            | Framework/product workflow | Preview specimen uses DS Card/InputOTP/Button only; no actual send, verify, recovery or access check           |

The source scan covers all 35 implementation files in design-ui/components/composite (excluding barrel exports). No raw typography classes remain and no fetch/storage/environment access was found in this scope. This is a source-scan finding, not a claim that all DS shell legacy APIs have migrated. The /pattern preview additionally includes layouts and shell compatibility specimens.

## Corrections

- Heading h1/h2/h3/h4 now maps to xl/lg/default/sm (default preference 24/20/18/16px). Local title emphasis has sm/default/lg (14/16/18px), approved on2026-12-08. Both use sans; Body retains its independent12/14/16px reading scale. Component defaults reference roles rather than upstream interaction-engine styling. HTML level remains explicit.
- Ordinary single-row header examples use heading-default. Local title examples explicitly use family=title; no inference from whether an icon is present.
- Toggle and ToggleGroup icon-only specimens no longer render size labels inside square controls. Labels sit outside with accessible option names.
- OTP specimens use Card atoms, responsive full-width layout, and InputOTP fill. Slot height stays fixed while available width is equally distributed. Framework behavior is not added.
- FieldTier's preview width no longer uses max-w-xl (a spacing-token collision); semantic content width prevents one-character wrapping. The component declares full/min-zero width and title-default.
- TableTitleCell removes extra control minimum heights and vertical gap. Body leading supplies compact readable separation; no custom font-size values.
- Selection/index merge into one 64px column. Non-selectable rows still display their index. Actions use 64px icon or explicit 128px buttons mode with shared right padding. ActionMenu uses a 32px icon target.
- Table width minimums use table-col tokens (120/140/160/200px); edge and external-action tokens are 64/128px. Numeric 12ch alignment is a content-dependent measure, retained.
- MetricCard icons are vertically centered. Values, trends and descriptions no longer compete for a randomly wrapping shared line; grids grow columns progressively with breakpoints.
- ShellPreferencePanel remains one implementation. Locale examples provide CN/EN markers and controlled content-width state; density/font examples are interactive. Production data and persistence remain host-owned.
- ViewModeSwitch delegates to SegmentedControl. Rounded and joined are appearances of the same implementation; the joined dark foreground is adjusted to preserve text contrast.
- Preview CSS scans source whenever runtime/TypeScript aliases source. Published DS CSS continues scanning dist. This avoids stale visual rules silently surviving a source edit.

## Controlled dynamic styles

A requirement to use atoms does not mean every span/div must become another React component. Structural HTML is allowed. Existing Card/Button/Input/Checkbox/Popover/Command/Icon primitives are reused wherever they provide behavior or appearance.

Remaining inline styles are explicitly limited to:

- Plot coordinates, data percentages, caller-selected series values and plot dimensions (BarChart, CategoryLayouts, CategorySeriesPlot).
- Semantic card veil recipe and supplied style extension (EntryCard, MetricListCard, Section).
- Shared decorative asset background (MetricCard).
- Popover width derived from its trigger (Combobox).
- Grid column structure (SectionHeader), table numeric alignment and caller column decisions (DataTable).

These are not independent typography, color or spacing systems. Controlled semantic tokens remain the source of visual values. The audit does not authorize product CSS to override private component selectors.

## Validation

Evidence is generated under output/playwright: composite-source-audit.json, component screenshots and browser checks. Browser checks cover typography preferences, OTP geometry (historical run; superseded by SC01 square-slot acceptance), icon-only content, selection/index/action geometry, FieldTier width, preference rows and rounded/joined interaction/contrast. A missing test worker or failed assertion is a failed run, never a pass. No DS package is published by this batch.

### Observed browser results

- /pattern: 71 specimen sections checked at 390/853/1579px; no heading overflow or text inside icon-only targets found by the explicit scanner. This does not claim every arbitrary child inside every specimen is responsive.
- Historical OTP full-width measurements are superseded: they validated the wrong rectangle contract. They are NOT acceptance evidence for the corrected square-slot implementation. SC01 requires width=height, capped at the declared control size, across the three viewports.
- DataTable merged edge 64px; action columns 64/128px; trigger 32x32px; right inset 16px for both modes in default density.
- FieldTier inputs measured 326/789/1024px; no one-character column remains.
- Header typography verified in all three font preferences; title/heading use the same sans stack. Preference preview includes CN marker and interactive content-width choices.
- Rounded/joined checked in 18 theme/density/font combinations. Selected contrast: rounded 5.71:1, joined light 6.25:1, joined dark 10.08:1. Both share selection and keyboard handling.
- Full browser reload has no new hydration error; a prior hot-refresh session did produce stale Radix ID mismatches, so that session was not used as clean-load evidence.

Package validation completed: all three package builds, declared export snapshot, strict react-server evaluation, generated re-exports, and packed-consumability checks passed (0 errors, 0 skipped server entries). Published CSS still scans dist; source-only preview wiring remains development-only.

Final full-suite attempt: 38 files / 645 tests passed; three worker starts timed out under memory pressure (overlay-trio, data-table-columns, toast). The aggregate run exited nonzero and is not recorded as green. A targeted rerun of the three unexecuted files is required after releasing the agent browser; previous independent overlay/table results do not silently replace this record.

Targeted recovery completed: the three unexecuted files passed, 77/77 tests, in 19.43s. Combined with the unchanged 38-file final run, all 41 files / 722 tests have now executed successfully. This is split-run evidence; the memory-constrained aggregate run itself remains nonzero. IdentityInfo separately passed 7/7.
