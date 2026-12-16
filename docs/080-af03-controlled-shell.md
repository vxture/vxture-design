# AF03 controlled shell interfaces

适用版本：**DS 18.0.0-rc.0**。范围：尚未发布的兼容接口候选；正式发版前需更新版本。

2026-12-06：本文件中的兼容 minor/保留旧职责描述为原候选历史。现已授权全量 Base UI 与 Framework 迁移，当前破坏性 API 和唯一归属以 [085](085-base-ui-framework-migration.md) 为准，需 major 评审。

This is a compatible DS candidate, not a published release. The source branch adds public APIs; a later reviewed release-preparation PR should assign a minor version (17.1). Tokens6/UI14 are unchanged. Existing exports, legacy ThemeProvider and ShellHeaderTools stay available during migration.

## Ownership

DS owns controlled presentation and generic interaction. App Framework owns tool order/presets, routes, preference persistence/synchronization, cookie domains, application-ready lifecycle, scope and scroll detection. Products own permission decisions and business data. `portalReturn` remains a generic host-supplied callback view; no platform request is added.

## Added seams

- `ControlledThemeProvider` accepts the full controlled `ThemeContextValue`. It applies/restores visual root classes only; no storage, cookies, platform synchronization or application-ready attribute. Install one visual root owner per document. Legacy ThemeProvider retains historical behavior until consumers migrate.
- Controlled `ContentWidthProvider` never reads/subscribes to storage. Existing `limits`, controlled value/change and uncontrolled compatibility remain.
- `ShellSidebarNav` accepts stable section IDs, controlled closedGroupIds/change. Controlled usage has no storage effects; legacy namespace changes reload the correct scope. Closed content stays mounted for animation, but inert/aria-hidden removes keyboard and screen-reader access.
- `ShellBrand.truncate` and `ShellIconGroup.spacing="actions"` expose truncation and stable4px spacing without consumer private selectors. Logo/label public class props remain.
- `ShellSearchField`, `ShellSearchResults` and `ShellScrollFeedback` are controlled visuals. Search has IME-safe Enter/Escape; transport/filtering/authorization stay host-owned. Scroll feedback uses real line elements, viewport-bottom8px plus safe area, no implicit scroll detection. Hosts omit it in print.
- `ShellDock presentation="surface" width="narrow|wide|fill"` uses DS panel widths and carries no fixed positioning/modality. Legacy mode remains; App chooses real dock/drawer/full-page host and focus/restoration semantics.
- `ShellThemeTool`, `ShellLocaleTool`, `ShellFullscreenTool`, `ShellNotificationsTool` expose existing generic interactions for App composition. ShellHeaderTools is deprecated as the fixed six-tool application recipe; no interaction implementation is copied.

DS does not remove default legal links, legacy cookie synchronization or old dock modes in this candidate. Consumer inventory, explicit routing migration and an approved major are prerequisites for removal. A new controlled entry is not evidence that every product has migrated.

## Design and verification

Figma file Fxrb8llzofI9MuNqQvTSEJ: preference component1913:8769 actual controls32px and corrected description; UserPanelTemplate3452:2255 keeps its key and now uses current header/avatar/preferences/row instances, with a pre-AF03 backup. Fixed tenant/header groups are labeled App recipe specimens. New native compositions: ShellSearchField3640:3107, ShellSearchResults3642:3111, ShellScrollFeedback3643:3129. Shared DS variables/styles and original primitive instances are retained.

Eight new behavioral cases plus existing system suites cover storage/ready isolation, root restoration, controlled width, namespace change, stable IDs, IME, line elements and public geometry. The standalone built-module Chromium consumer checks27 viewport/density/font combinations and actual interactions, with no storage or cookies. Screenshots and reports are emitted at output/af03 and retained by CI. This consumer uses built DS exports and declared workspace dependencies; it is not a registry installation or product integration claim. Existing packed-consumability checks remain mandatory.

Any failed assertion stays a failure; the initial namespace tests incorrectly assumed animation unmounting and were corrected to test aria-expanded plus inert/aria-hidden. The browser fixture initially exposed a narrow layout overlap and truncation failure; both were fixed before rerunning, without forced clicks or skipping widths.

Production Framework/vxtpl adoption remains blocked until this DS PR is reviewed, merged and its candidate version is formally released. Do not commit machine-specific file dependencies or publish a branch build as a release.
