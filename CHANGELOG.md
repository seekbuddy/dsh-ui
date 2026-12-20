# Changelog

All notable changes to `@seekbuddy/dsh-ui` are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/). While the version is `0.x`, a minor bump may contain
breaking changes; they are listed under **Breaking**.

Upstream DSH synchronizations are recorded with the DSH tag they move to; the full list of local
changes to the DSH layer lives in [UPSTREAM.md](UPSTREAM.md).

## [0.3.0] - 2026-12-20

DSH layer synchronized with `dsh-v0.3.0-rc.4` (from `dsh-v0.2.2-rc.1`).

### Breaking

- `useAnchoredPosition` and `AnchoredPositionOptions` are removed upstream. Use `Menu` or `HoverCard`, or
  place your own panel with CSS Anchor Positioning.
- `rankByName` is removed upstream. `TextSearchIndex` from `@deepseek-ai/dsh-util-text-search` replaces it.
- `Menu` drops `getAnchorRect`. Pass `anchorRef` for an external trigger, or `anchorPoint` (`{ x, y }` in
  client coordinates) to open at the pointer.
- `Menu` with `portal` and `HoverCard` in its default `compact` variant are placed with CSS Anchor Positioning. In a browser without
  it they are not positioned next to their anchor.

### Added

- From upstream, on the root entry: `DropZone`, `InspectButton`, `MarqueeText`, `useHoverMarquee`,
  `usePointerGrace` and the `QuoteSummary` type. On `/markdown`: `FenceCodeBlock`, `FenceMathBlock` and
  `MarkdownDelegateFenceInfo`. On `/icons`, in both weights: `IconAgentsOutline*`, `IconCursorOutline*`,
  `IconDragDotsFill*`, `IconEyeOutline*`, `IconEyeOffOutline*`, `IconFilesDiffOutline*`, `IconHubOutline*`,
  `IconKeyboardOutline*`, `IconLayersOutline*`, `IconMailReadOutline*`, `IconMailUnreadOutline*`,
  `IconQuoteOutline*`, `IconRemoteConnectionOutline*`, `IconScreenshotOutline*`, `IconSpeakerOutline*`,
  `IconTerminalOutline*`, `IconUploadOutline*`, `IconWifiOutline*`, `IconWifiOffOutline*`, `IconWindowOutline*`.
- New optional props from upstream: `Menu` `search` / `maxVisibleRows` / `submenuBackLabel` /
  `isExternalTrigger`, `HoverCard` `side` / `gap` / `surface`, `Checkbox` `indeterminate` /
  `modalAutofocus`, `Switch` `autoFocus` / `describedBy`, `Modal` `tone`, `QuotePreview` `summary`,
  `MarkdownDelegate` `renderCode`.
- 39 tokens, including `--dsw-alias-hovercard-*`, `--dsw-alias-card-*`, `--dsw-alias-chart-*` and
  `--dsw-alias-json-tree-*`.

### Changed

- Markdown math uses upstream's own parser with stricter rules for which delimiters open a formula; TeX that
  KaTeX cannot parse now stays text.
- `writeClipboard` falls back to `execCommand('copy')` when the Clipboard API refuses the write, and
  returns focus to the control that had it.
- `katex` moves to `^0.18.7`, `shiki` and `@shikijs/langs` to `^4.4.3`, `mdast-util-from-markdown` to
  `^2.1.0`; `@deepseek-ai/dsh-util-code-language` is pinned to `0.3.0-rc.4`. `mdast-util-math` and
  `micromark-extension-math` are no longer dependencies; `micromark-util-decode-string` is new.

### Fixed

- Every `Icon*` component rendered blank in 0.2.0-beta.1 outside a DSH host, including the icons inside
  `Menu`, `Checkbox`, `Empty` and other components: they referenced a sprite only the host mounts. The
  artwork is now drawn inline.

## [0.2.0-beta.1] - 2026-11-05

DSH layer synchronized with `dsh-v0.2.2-rc.1` (from `dsh-v0.2.0-rc.2`).

### Breaking

- `projectUserText` and `UserTextReferences` are removed upstream. Split the text yourself and render
  the pieces with the new `UserTextRun` and `ReferenceChip`.
- `TerminalBlockLabels` requires `commandLine: (line: number) => string`, the accessible name of a
  command line that overflows horizontally.
- `MarkdownDelegate.fileImages` requires `fileDrag: FileDragActions`.
- `Tooltip` now injects `onPointerEnter` / `onPointerLeave` / `onPointerDown` into its trigger child
  instead of `onMouseEnter` / `onMouseLeave`.
- The token `--dsw-specific-sidebar-nav-item-hover` is removed.

### Added

- From upstream, on the root entry: `UserMessageBubble`, `UserTextRun`, `ReferenceChip`, `AnimatedRows`,
  `useRowDragPreview`, `ZoomControls`, `DOCUMENT_ZOOM`, `InlineEditor`, `HoverCardGroup`,
  `DraggableImage` and the `FileDragActions` types, `useClipboardCopy`, `QuotePreview`,
  `isMobileDevice`, `MENU_TRANSITION_MS`. On `/blocks`: `CommandText`. On `/markdown`:
  `DetailDocument`, `detailDocumentState`, `useDetailDocumentLabels`, `useMarkdownDelegate`,
  `MarkdownMenuTarget`, `formatQuoteText`. On `/icons`: `ICON_SYMBOLS`, `IconAppsAdd*`,
  `IconDragHandle*`, `IconSave*`, `PermissionIconAutoReview*`.
- New optional props from upstream on `Menu`, `HoverCard`, `SegmentedTabs`, `TerminalBlock`, `Tooltip`,
  `MarkdownText`, `DisclosureRow`, `ImageLightbox` and `MarkdownDelegateProvider`; see UPSTREAM.md.
- Tokens `--dsw-alias-illustration-*` (six) and `--dsw-alias-state-done-primary`.
- Storybook pages for every new export.

### Changed

- `@deepseek-ai/dsh-util-code-language` is pinned to `0.2.2-rc.1`.

## [0.2.0-beta.0] - 2026-10-09

First release under the name `@seekbuddy/dsh-ui`. DSH layer synchronized with `dsh-v0.2.0-rc.2`.

### Breaking

- The package is renamed from `dsh-ui-primitives` to `@seekbuddy/dsh-ui`. Entry paths are unchanged:
  replace the `dsh-ui-primitives` import prefix.
- `BrandWordmark`, `FishLogo`, `FISH_LOGO_PATH` and `FISH_LOGO_VIEWBOX` are removed. They draw
  DeepSeek's brand marks, which the MIT license does not cover.
- `Switch` from `/seekbuddy` now uses upstream's colours: the on track is `--dsw-alias-brand-primary`
  (black in light, near-white in dark) instead of business blue, and the thumb follows
  `--dsw-alias-label-primary-foreground` / `--dsw-alias-switch-thumb` instead of a fixed white.

### Added

- Documentation for every extra component in `docs/components/`: usage, examples, behaviour,
  accessibility and API tables generated from the TypeScript source. Every prop and field now has JSDoc.
- Chinese documentation next to the English pages (`README.zh.md`, `CONTRIBUTING.zh.md`,
  `docs/components/*.zh.md`), following upstream DSH's bilingual pairing; the former
  `README.zh-CN.md` is now `README.zh.md`.

### Fixed

- `diff` and `@deepseek-ai/dsh-util-code-language` are declared as dependencies. Both were imported
  but not declared, so installing the package outside the original monorepo failed to resolve them.
- `DangerButton` and `SubtleButton` forward their ref to the underlying `<button>`, so they work as
  `Tooltip` and `HoverCard` anchors.
- Divider lines in `DatePicker`, `DateRangePicker` and `TimePicker` are 0.5px hairlines, matching
  the DSH styling rules.
- `TimePicker` no longer overrides the theme's scrollbar width.

### Known issues

- `DateField`, `DateRangeField` and `TimeField` log React's `useLayoutEffect does nothing on the
  server` warning during React 18 server rendering. The markup is correct; the popover position is
  computed on the client.

[0.3.0]: https://github.com/seekbuddy/dsh-ui/releases/tag/v0.3.0
[0.2.0-beta.1]: https://github.com/seekbuddy/dsh-ui/releases/tag/v0.2.0-beta.1
[0.2.0-beta.0]: https://github.com/seekbuddy/dsh-ui/releases/tag/v0.2.0-beta.0
