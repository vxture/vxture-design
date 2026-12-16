# Shadcn-aligned primitives and composition convergence

适用版本：**DS 18.0.0-rc.0**（本地未发布候选）

Date: 2026-12-02. Work in progress, not a release approval.

## Design baseline

Primitives follow shadcn/Radix anatomy, accessibility, keyboard and state contracts. Vxture retains its semantic tokens, stable size axis and independent typography/density preferences. No return to hardcoded Tailwind primitive font sizes or product-specific CSS. Shadcn is not a full admin product layout system; compositions must additionally apply mature enterprise information design (Ant Design descriptions/forms/tables and Carbon form/grid patterns as comparison models). These are design principles, not a claim of a fresh external-source audit.

Control sizing, visual prominence and layout width are separate axes. A full-width parent does not authorize stretching square OTP slots, icon targets or avatars. Labels are supporting information, values are primary; readonly facts do not inherit editable-control minimum height. Item-internal gaps must be smaller than inter-item gaps.

## Batches

| Batch | Scope                                                                                                               | Acceptance                                                                                   |
| ----- | ------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| SC00  | Audit ownership and shadcn primitive anatomy; inventory current departures                                          | Each departure has a reason or correction; DS vs Framework boundaries recorded               |
| SC01  | Trigger widths, Field form/display, OTP square geometry, Calendar rhythm, Table alignment, compact fact/card layout | Current user markers addressed; actual computed geometry, focus and selection tested         |
| SC02  | Primitive family review: Button/Input/Select/Toggle/Checkbox/Radio/Menu/Popover/Dialog/Tabs                         | State, size, keyboard, disabled/error and label/value hierarchy matrix                       |
| SC03  | Form compositions: FieldTier, DialogForm, filters, editable rows, validation                                        | Vertical/horizontal, short/long/empty/error, container width and responsive stacking         |
| SC04  | Data compositions: DataTable, cards, metrics, lists, descriptions                                                   | Shared edges, title/body/metadata hierarchy, fixed functional columns and dense datasets     |
| SC05  | Page layout and shell compatibility specimen review                                                                 | Generic layout stays DS; platform recipes and persistence have explicit Framework ownership  |
| SC06  | Complete visual regression, documentation, release review                                                           | Browser evidence and tests cover final source; publish only through existing release process |

Batches SC02-SC06 require further execution; this document does not mark them complete. Figma/library synchronization is not completed by a local CSS change.

## Consolidated execution groups (approved 2026-12-02)

Original SC IDs remain acceptance traceability IDs; related implementation and verification are grouped to avoid repeating the same changes.

| Order | Group                     | Original batches | Delivery                                                                                             |
| ----- | ------------------------- | ---------------- | ---------------------------------------------------------------------------------------------------- |
| 1     | Primitive baseline        | SC02             | Shadcn anatomy, accessible state/keyboard behavior, shared token and size recipes                    |
| 2     | Controls and forms        | SC01 + SC03      | Complete current corrections together with FieldTier, dialogs, filters, editable rows and validation |
| 3     | Data and page composition | SC04 + SC05      | Tables/cards/metrics/descriptions, layout and controlled shell boundaries                            |
| 4     | Unified acceptance        | SC06             | Final-source tests, browser evidence, documentation/Figma parity review and release review           |

SC00 supplies the ownership baseline throughout. Current SC01 edits are preserved as unverified work, not reported complete. Each original batch retains its own acceptance checklist even when execution is combined. No repeated user approval is required for work already authorized; actual publication follows the existing DS release process.

### Resource discipline

The preview started by this task used about 1953MB working set / 2409MB private memory (PID28888). It and its verified pnpm/Next launcher processes were stopped at the user's resource complaint. Available physical memory increased from roughly 5.8GB to 7.96GB. No stale task-owned test/browser process was found in that inspection; unrelated applications were left running.

- Run at most one expensive stage at a time: preview/browser, build, type-check or tests.
- Keep one test worker; use affected families first, aggregate acceptance once final source is stable.
- Do not retry the same worker-startup failure repeatedly without inspecting resource conditions.
- Start preview only for active visual checks or explicit user preview requests; avoid simultaneous background rebuilds.
- Record incomplete checks and close task-owned verification browsers promptly.

## SC01 implementation decisions

- DatePicker/Combobox default to content width; explicit fill supports form columns. Trigger text truncates within narrow hosts. DatePicker supports the shared size axis. Remove unrelated 192px media width from examples.
- FieldLabel uses label-default and muted foreground, retaining required and error semantics. FieldGroup presentation=display reduces internal gap and removes FieldValue's control-height minimum; form remains stable for mixed input/value rows. Existing labeled orientation supplies left-label/right-control editing, not a duplicate component.
- Responsive FieldGroup grows from one to two/three columns; avoid rendering multiple narrow fields on a phone.
- OTP fill means fit square cells within available space, capped by the declared size; no horizontal stretching above natural width. Verification cards use a semantic panel-width cap, not an unconstrained viewport strip.
- Calendar keeps 40px day targets while removing extra inter-week margins.
- Table uses centered heads, content-type alignment, tabular numeric cells, fixed semantic functional columns. State specimens use StatusBadge. DataTable retains selection/index fusion and action ownership.
- FactList uses neutral 12px labels, 14px semibold values, semantic tone on values. LabeledValue uses title-lg rather than oversized heading.
- MetricListCard uses shared label/content alignment; footerActions is separate from informational footer. Caller still owns data and navigation.

## Required validation

Browser: content and fill triggers, narrow long text, vertical/labeled field pairs, readonly hierarchy, OTP squares across 390/853/1579px and all densities, compact calendar with unchanged targets, numeric/header alignment, card title/content x coordinates. Keyboard and selection regression use existing tests. No broad release-complete claim while later batches remain open.

## Current validation status

SC01 class/recipe guardrail passed after the geometry changes. The first targeted test attempt ran zero tests: all four worker starts timed out under memory pressure. Browser navigation also timed out. These are failed/incomplete validations, not evidence of correctness. The no-isolation single-worker retry also failed before executing tests (worker startup timeout, 60s). SC01 remains open until tests and browser geometry checks can run. The earlier batch's 722 results do not validate these new changes.

Further recovery: fork-pool / single worker / no isolation also timed out at worker startup after 60s, with zero tests executed. All three attempts failed before assertions. SC01 is blocked on execution environment capacity; later batches are not started on top of unverified changes. The currently running type-check has not yet returned. No package publication or Figma synchronization is claimed.

## Execution recovery and consolidated progress — 2026-12-02

Historical worker-start failures above remain incident history, not the current blocker. After stopping the preview, sequential single-worker runs passed: SC02 affected families 67 tests; controls/forms/data families 176 tests; final design-ui aggregate 41 files / 726 tests, exit 0. UI type-check and preview type-check passed. Class/recipe guardrail passed 114 components / 1505 class lists.

| Batch       | Current result                                                             | Remaining acceptance                                                            |
| ----------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| SC00        | Ownership baseline recorded in 081/082                                     | Framework extraction remains a separate release/migration task                  |
| SC02        | Primitive source review and regressions passed                             | Final release guards tracked in SC06                                            |
| SC01 + SC03 | Controls/forms corrected; regressions and targeted browser geometry passed | Broader dialog/filter interaction matrix remains subject to final acceptance    |
| SC04 + SC05 | Data/layout source review and current specimen checks implemented          | Full theme/interaction review of all page/shell specimens is not yet signed off |
| SC06        | Final UI aggregate green; 27 geometry cases green                          | Build/export/package guardrails and release review; Figma parity not completed  |

Additional corrections: Field labeled layout stacks below sm; MetricListCard uses independent title/action tracks and omits the empty icon column when icon is absent. Its title, body and footer share one content edge. Added a no-icon/long-title/action specimen. Native Table align conflict resolved by omitting native align before declaring the semantic union.

Preview wiring defect found by browser: drive-qualified Turbopack aliases return 500 on Windows. Project-relative paths are required; workspace-root-relative paths incorrectly fell back to old dist for internal dependencies. The final project-relative mapping was verified from the actual MetricListCard DOM (grid layout plus footerActions), not just an HTTP 200. This is development-only; package consumers still use built exports.

Browser evidence: output/playwright/sc06-check.cjs.txt and sc06-geometry.txt; screenshots sc06-c-InputOTP.png, sc06-c-Field.png, sc06-c-MetricListCard.png, sc06-c-Table.png. 390/853/1579px × compact/default/comfortable × small/default/large = 27 cases, no failures for OTP squares/caps, card content alignment/action collision, phone field stacking or specimen heading overflow. DatePicker natural trigger 143.875px vs explicit fill512px; Calendar day targets40×40px. DataTable selection/index64px, icon-actions64px, 32×32px trigger, default right padding16px. FactList label12/400 and value14/600 verified. These checks do not claim every possible nested custom child is responsive.

Task-owned browser and preview were closed before builds; no concurrent heavy stages. No publication or Figma synchronization claimed.

Final package checks: all three package builds passed; full pnpm guardrails passed including packed consumption, server entries and re-export parity. Initial guardrail run correctly rejected missing applicable-version headers in the three new audit documents; headers corrected and full chain rerun green. Shell aggregate found a stale h-icon-xl assertion for the preference control; implementation uses the approved h-control-md (both32px). Updated the assertion to the control-size contract without changing geometry. Final shell rerun pending.

Shell recovery: aggregate20 files /458 tests initially455 passed,3 failed on stale semantic class assertions (control sizing, selection recipe, header label). All three affected files reran successfully75/75 after updating to the approved tokens/selection geometry. Combined split-run coverage includes all458 tests; the original aggregate remains recorded nonzero. No runtime behavior assertion removed.

## Final local candidate acceptance

`pnpm test:compositions` is now a maintained executable check (start the local preview first). It runs one browser/page serially:3 widths ×2 themes ×3 densities ×3 text preferences =54 cases. Report includes source fingerprint, browser version, measured rectangles and failures under output/playwright/compositions/report.json. Missing specimens, stale-dist flex card markup, absent footerActions, non-square/oversized OTP, overlapping card actions, misaligned card edges, phone fields failing to stack, overflowing specimen headings or uncaught browser errors fail the command. Browser always closes in finally. It does not measure every arbitrary caller slot or replace product end-to-end testing.

The first executable run rejected a narrow raised Section title. Its failure screenshot also exposed ViewHeader description squeezed into one-character lines by an always-inline action. SectionHeader now gives title/description all columns on phone and moves actions below; ViewHeader uses explicit icon/content/action tracks and wraps actions below on phone. Both retain desktop inline actions. Header text allows long-word wrapping. After correction all54 cases passed; affected structure regression65/65 passed. The temporary inline line-break experiment was removed.

Local completion scope:

- SC02: primitive source baseline + affected state/keyboard regression complete.
- SC01/SC03: controls/forms corrections + regressions + targeted responsive checks complete.
- SC04/SC05: data/page presentation corrections + ownership audit + targeted specimen checks complete. No Framework extraction, product migration or platform data access added.
- SC06: local code acceptance covered by tests, type/lint, builds, guards and rendered matrix. Release acceptance remains OPEN.

Remaining release work (not represented as completed):

1. Review cumulative typography/controls API and visual migration against package version policy; prepare changelogs and version decision.
2. Figma library parity and design review are not performed by these local code checks.
3. Review PR/required CI, main dry-run, merge and publication through050. No local publish. No products updated in this batch.
4. Existing Shell/ContentWidth compatibility APIs retain their current behavior; relocating persistence or account recipes into Framework is a separately scoped migration, not silently performed here.

Acceptance history is retained above. The initial failures are not erased by later passes. Do not infer a registry release, remote branch synchronization or Figma synchronization from local acceptance.

Final-source rechecks after responsive header correction: three-package build passed again; whole workspace type-check passed; format:check passed; git diff --check passed; full guardrail chain passed again (114 components /1509 class lists; server0 errors/0 skipped; packed consumption0 errors). Entire workspace lint passed earlier; the final affected structure files receive targeted lint after rendered acceptance. UI aggregate726 and shell split-run458 remain the behavior baseline, supplemented by final affected structure65. No registry publication, remote push or Figma changes performed.

User follow-up: both OTP verification specimens now use3–3 groups, with first/last slot aligned to the action content edges. lg digits use display-xs with a slot-relative cap; the existing1em caret inherits the fitted digit size. Maintained composition acceptance now checks both panels,3+3 membership, outer-edge alignment and font containment in all54 cases. These replace the earlier centered-six-slot specimen only; Card padding and square-slot geometry remain standard.

Follow-up menu/detail/header review: DropdownMenu and ContextMenu preview each show default unnamed groups and optional named categories; separators remain. Shared menuItemContent owns16px-default icon/label spacing. Check/radio indicators now participate in normal flow to share the same label edge. inset derives from DS padding/icon/gap tokens. Header ActionMenu uses horizontal three-dot icon; all three SectionHeader specimens show persistent more. Description-present action spans both header rows and bottom-aligns; description-absent action centers. DetailRow gains optional semantic icon, forwarded by EditableRow; no product labels or platform fetching introduced. Composition acceptance now asserts multiline bottom alignment, single-line centering and action+more presence across the preference matrix. Manual default-theme browser checks observed16px gaps, unchanged submenu chevron/shortcut and no generic visible title in default menus.

## Data/metric/scope follow-up

Implemented the ten marked requests: DataTable hover number/checkbox swap, row and Space toggle with interactive descendants excluded; numeric widths measured per loaded column; MetricCard value/trend bottom-aligned inline when space permits, functional icon at top; real selectable leading/trailing columns and connected bulk state in ListPageTemplate; reusable ShellResourcePanel/ShellResourceMenu pair with generic header/resources/summary/actions slots; management/product preview recipes; no visible tenant identifier, divided header, total+bar with usage tooltip; single-line navigation; preference control outline; user phone/scope identity with logo and switch callback. Preview selection dialog updates the paired resource summaries as well as the user scope. Host data, authorization, actual routing and billing logic remain outsideDS.

New table-inset token fixes density-dependent padding expanding the fixed64px columns. Numeric browser acceptance initially failed on a font-size change even though the outer table did not resize; root preference MutationObserver now remeasures. First leading/trailing check exposed large-font/comfortable density expansion; fixed insets and bounded action-header text correct it. Both failures remain recorded as findings, not skipped assertions. Final54-case run also covers measured numeric widths, functional columns, inline metric trends and two resource surfaces. Manual browser checks verified number opacity1/checkbox opacity0 normally, checkbox opacity1 on hover, click select/deselect, usage tooltip content, product popup, scope chooser and scope propagation. Relevant unit runs: UI109 passed; shell155 passed. Final build/guards remain tracked below; no publication/Figma sync claimed.

Export review: the guard correctly rejected the two added shell exports. Per050 this is an additive minor API change; proposed release candidate versions aretokens6.1.0/ui14.1.0/system17.1.0 (new token and compatible optional APIs included). Unreleased changelog entries record the decision; actual package versions remain the existing17.0.0 baseline until the release-preparation PR. The export snapshot is updated only to include the reviewed ShellResourcePanel/ShellResourceMenu additions. This updates local acceptance, not registry publication or release approval.

Final follow-up checks: three-package build passed; full guardrails passed after recording the minor export decision (0 export violations, server0 errors/0 skipped, packed consumption0 errors). UI acceptance expanded to5 files/124 tests: first122 passed and2 stale class/DOM assertions failed, then the2 affected files reran69/69 after asserting dt ownership and fixed table-inset. Combined relevant UI124 and shell155 have executed successfully; this is split-run evidence, not a new whole-suite claim. Composition matrix54 passed plus explicit browser interaction checks; final fingerprint is reconfirmed after formatting. Native favicon404 remains a preview asset issue unrelated to component/runtime errors. Preview stays on3060 after checks.

User correction: action overflow uses more-vertical globally throughActionMenu; the previous horizontal-three-dot decision is superseded. Breadcrumb horizontal ellipsis remains content omission, not an action menu. Phone leading icon now precedesPhoneNumber and aligns with the scope/logo leading column.

Inline identity correction: TenantInfoOneline/UserInfoOneline now inherit host font size, weight and baseline, with1em marks and no badge padding/fixed-height wrapper. Body default14px/22px remains one22px line. Compatibility size props remain accepted without enlarging prose. Compact two-line identity variants retain their independent layout. Account badge specimen useslead=row, matching all other row icons; badges remain separate. Restore resource descriptions(workspace shared quota/storage) and management billing descriptions(excluding coupons/current period); only bottom destination rows stay description-free.

Border diagnosis (analysis only; not applied): control-border light=neutral600/oklch43.9%0 0(~~#525252), dark=neutral400(~~#a3a3a3). Generic border isneutral200/light andneutral600/dark. Outline buttons, inputs and preference tracks reusecontrol-border, hence the strong neutral wireframe appearance. Recommended direction: low-chroma cool blue-gray for neutral boundaries; subtle container separators < control default < hover emphasis; reserve saturated brand blue forfocus/selected and semantic colors forstatus. This follows the role separation seen in enterprise systems (e.g. Fluent/Carbon/Ant); no fresh external-source comparison claimed. Avoid one universal stroke and do not weaken controls whose boundary is the main affordance below their required non-text contrast. Candidate palette needs light/dark surface contrast and disabled/focus/error review before a global token change. No color token changed by this analysis.

Inline identity follow-up: defaultUserAvatar applies a60% silhouette inside its avatar box, so a14px inline mark shrank to~8px. Inline-only fallback now uses the full1em DS user line icon on transparent background; picture loading/fallback stays RadixAvatar. Tenant/user inline variants accept optionalhref/linkComponent, native anchor semantic, link color and hover/focus surface, no underline. Plain variants stay spans. Preview first paragraph links, second paragraph plain. Preview type-check passed and identity8/8 tests passed; no new public export.

Inline-avatar baseline correction: inline-flex exposed its child text baseline and displaced the avatar below the adjacent organization SVG. Inline avatar root now usesinline-block with the identical-0.125em alignment; image/icon fills100% of the1em box, custom fallback no longer shrinks its containing box. Browser checked small/default/large: organization/person top and bottom equal exactly, both12/14/16px squares; paragraph remains20/22/24px tall. Default personSVG is14×14 inside14×14 root. Link preview exposes native detail anchors with no underline.

User refinement supersedes1em: inline marks now1lh(20/22/24px by text preference), occupy reserved inline width only and are positioned without enlarging20/22/24px paragraph line boxes. Linked identities sharepx-xs horizontal padding and whole-block href. Standard scope picker correction: removed the preview-wideDialog; tenant and user entry now wrap the same ShellScopePanel in320px ShellPanelContent. Host-provided switchControl supports anchored popover without DS owning account data. Nested opening does not close parent; selection closes picker and propagates. Browser verified320px and selection/nested keyboard flow. Pointer test exposed viewport reachability; shared content now caps toRadix available height and scrolls internally.

2026-12-03 stroke implementation candidate: addedstroke-subtle/stroke-outline, remappedborder/input/control-border/stroke-emphasis/stroke-disabled to restrained neutral+brand T1 blends; ring/error remain semantic. Reuse shared panel/hairline recipes; action outlines lighter than input boundaries; valid/unfocused hover emphasis on text controls. Color page includesstroke-specimens with six roles and real controls. Semantic/theme generators pass135 colors per mode. Resource limit: available physical memory~0.57GB, preview remains stopped, no browser/build started. Contrast/visual acceptance and heavy checks remain incomplete; do not publish on this evidence. Previous task work is preserved.

2026-12-05 scope consolidation: removed preview ScopePickerPopover wrapper. ShellScopePanel is the single public component: optionaltrigger owns320px standard popover; no trigger renders the same private body inline. User/tenant entries and standalone specimen sharePREVIEW_SCOPE_GROUPS, including type badges and option descriptions. No new export or separate tenant/user component. During low memory preview is stopped for one targeted single-worker verification, then restored on3060.

2026-12-05 verification limit: focused ShellScopePanel test did not execute: Vitest single-worker startup timed out after60s (exit1, zero tests). Available physical RAM subsequently measured~315MiB; no repeat test/build/type-check was started. TypeScript transpile-only syntax checks passed for ShellPanel.tsx, registry.tsx and shell-panel.test.tsx; targeted git diff --check passed. These are syntax checks only, not type or interaction acceptance. Global source search confirms no ScopePickerPopover/scopePicker duplicate remains; inline specimen and user/tenant switch triggers use the same public ShellScopePanel and shared preview groups. Runtime acceptance of this latest consolidation remains pending.

Preview restoration attempt on3060 did not reach Ready under current memory pressure: localhost returned502 and direct127.0.0.1 request timed out (HTTP000). Stopped the attempted preview process to avoid prolonging resource pressure. Preview availability is not verified; no port change.

Correction to the preceding preview note: shutdown drained buffered Next output showing Ready in98.2s. Thus startup eventually completed, but neither HTTP probe succeeded before shutdown and rendered availability remains unverified. The attempted service was stopped;3060 is unchanged.

2026-12-06 post-reboot verification: pnpm build passed for tokens/ui/system including ESM/CJS/declarations. Serial workspace type-check passed for all four packages. Full preview production build passed including lint/type validation and11 static pages. Focused shell/identity tests initially99/100: one stale surface assertion expected ring-foreground/10 after the shared recipe migrated to ring-border. Corrected that assertion; shell-panel rerun92/92 passed; identity8/8 passed in the initial run (split-run evidence). The new single ShellScopePanel trigger/select/close regression passed. Preview dev restored on3060 with1536MiB Node heap cap; Ready36.2s and GET/pattern HTTP200 confirmed. No full-suite/visual-contrast/Figma/release acceptance implied; no publication or remote synchronization performed.
