# Decision log — Component Kit (Task 5)

## 2026-12-07 — Choosing the compound component

- **Did:** Selected Accordion as the first compound component; implementation has not started.
- **Options considered:** Tabs or Accordion, weighed by composition flexibility, shared state, and accessible keyboard/ARIA behavior. Read `docs/advanced-hooks.md` → Composition patterns and Accessible widgets.
- **Decision & justification:** Accordion, because it conveniently supports shared state through context, flexible composition of elements, and a clear ARIA and keyboard model for accessibility and testing.
- **Concepts explained:** Compound components can share state through context while allowing consumers to compose their parts.
- **TODO:** Sketch the component plan before implementation.

## 2026-12-07 — Choosing Accordion state ownership

- **Did:** Chose the Accordion state ownership model; implementation has not started.
- **Options considered:** Controlled, uncontrolled, or supporting both; weighed parent access to open sections, initial state, and API complexity. Read `docs/advanced-hooks.md` → Composition patterns → Sharing State Between Components.
- **Decision & justification:** Support both, because the small increase in API complexity lets the component work independently and when a parent needs to control open sections.
- **Concepts explained:** Controlled state is owned by a parent; uncontrolled state is owned internally, with an optional initial value.
- **TODO:** Choose the expansion mode, then sketch the component plan before implementation.

## 2026-12-07 — Choosing Accordion expansion behavior

- **Did:** Chose the Accordion expansion behavior; implementation has not started.
- **Options considered:** Allow one open section at a time or allow multiple; weighed supported content scenarios, value shape, and keyboard behavior. Read `docs/advanced-hooks.md` → Accessible widgets and the WAI-ARIA Accordion pattern.
- **Decision & justification:** Allow multiple open sections, because some scenarios need one focused section while others need side-by-side comparison; a mode-discriminated prop keeps the value strictly typed.
- **Concepts explained:** The expansion policy affects the shape of the controlled value and should be represented in the component's types.
- **TODO:** Sketch the component plan before implementation.

## 2026-12-07 — Planning the Accordion API

- **Did:** Planned separate `Accordion`, `AccordionItem`, `AccordionTrigger`, and `AccordionPanel` components. The root owns state and shared context; each item has a key and disabled flag with item-local context. The trigger owns button semantics and keyboard handling; the panel owns region semantics and visibility. Planned a single `string[]` value for controlled and uncontrolled modes, with `value`/`defaultValue` and `onValueChange`. ArrowUp/ArrowDown/Home/End move focus among enabled triggers; Enter/Space toggle the focused item; Tab navigation stays native.
- **Options considered:** Keep only multiple expansion or make single/multiple configurable; weighed scenario coverage, API complexity, and the controlled value's type. Read `docs/advanced-hooks.md` → Composition patterns.
- **Decision & justification:** Keep only multiple, because it covers the main scenarios without unnecessary API complexity and keeps state/callbacks as one clear `string[]` type rather than discriminated union types.
- **Concepts explained:** Root and item contexts can divide shared Accordion state from item-specific identifiers and behavior; each component will live in its own file as requested.
- **TODO:** Decide the closed-panel lifecycle, then implement the Accordion incrementally and add behavior tests.

## 2026-12-07 — Choosing the closed-panel lifecycle

- **Did:** Chose to keep closed Accordion panels mounted and hide them.
- **Options considered:** Keep panel content mounted and hidden, or conditionally unmount it; weighed preservation of internal state/DOM, effects, focus, and accessibility behavior. Read the WAI-ARIA Accordion pattern.
- **Decision & justification:** Keep panels mounted, because their internal state and DOM persist, effects do not restart on each toggle, and the hidden panel stays out of the accessibility tree and tab order.
- **Concepts explained:** A mounted panel with the `hidden` attribute preserves component state while hiding the panel from interaction and accessibility navigation.
- **TODO:** Implement the Accordion incrementally and add behavior tests.

## 2026-12-07 — Defining Accordion state props

- **Did:** Chose and added a type-only controlled/uncontrolled props contract for Accordion; verified it with `pnpm exec tsc --noEmit`.
- **Options considered:** Mutually exclusive TypeScript prop types or optional values with runtime mode detection; weighed compile-time clarity, error timing, and API explicitness. Read `docs/advanced-hooks.md` → Sharing State Between Components.
- **Decision & justification:** Use mutually exclusive types, because strict type safety makes the API explicit and catches invalid prop combinations at compile time rather than runtime.
- **Concepts explained:** An empty array is a valid controlled value; a props union can distinguish required controlled `value`/`onValueChange` from uncontrolled `defaultValue` with an optional callback.
- **TODO:** Implement root state and context; choose a testing strategy before writing behavior tests.

## 2026-12-07 — Choosing Accordion keyboard wrapping

- **Did:** Chose configurable wrapping for arrow-key navigation through the `loop` prop; wrapping is off by default.
- **Options considered:** Always wrap, never wrap, or make wrapping configurable; weighed boundary behavior and whether consumers need control. Read `docs/advanced-hooks.md` → Accessible widgets and the WAI-ARIA Accordion pattern.
- **Decision & justification:** Make it configurable, because this gives a predictable stop at list boundaries by default while letting consumers enable cyclic navigation when needed.
- **Concepts explained:** A keyboard-navigation prop changes component behavior and should be treated as part of the public API.
- **TODO:** Apply configurable wrapping when implementing trigger keyboard behavior.

**2026-12-07 — Note:** `CHANGELOG.md` already contained entries not added through the AI-maintained record; preserved them and recorded the latest decision separately.

## 2026-12-07 — Implementing Accordion root state and context

- **Did:** Added the Accordion root with controlled and uncontrolled value handling, change callbacks, and context for open values and item toggling. `loop` remains declared but unused.
- **Options considered:** For state, controlled props read directly while uncontrolled state is initialized from `defaultValue`; for sharing, context provides the open keys and toggle action. The existing decision and component plan are recorded above; reference: `docs/advanced-hooks.md` → Composition patterns.
- **Decision & justification:** Support both controlled and uncontrolled modes, because the small increase in API complexity lets the component work independently and when a parent needs to control open sections.
- **Concepts explained:** Controlled updates notify the parent without mutating internal state; uncontrolled updates change internal state and optionally notify the parent. The context hook throws when used outside the root.
- **TODO:** Decide a testing strategy before adding behavior tests; implement `Item`, `Trigger`, and `Panel` separately. Connect `loop` when adding trigger keyboard behavior.

## 2026-12-07 — Choosing Accordion item context

- **Did:** Added `AccordionItem`, its `value`/`disabled` props, and an item-scoped context for descendants.
- **Options considered:** Store item data in an item-scoped context, or pass `value` and `disabled` separately to each child; weighed composition flexibility, keeping Trigger and Panel aligned, and API complexity. Read `docs/advanced-hooks.md` → Composition patterns → Passing Data Deeply with Context.
- **Decision & justification:** Use local context from `AccordionItem` to keep child APIs clean without duplicating keys, allow wrappers between parts, and ensure Trigger and Panel use the same section identifier.
- **Concepts explained:** An item-level provider can carry item-specific data while the root provider carries shared Accordion state.
- **TODO:** Decide a testing strategy before behavior tests.

## 2026-12-07 — Choosing Accordion item IDs

- **Did:** Added stable paired trigger/panel IDs generated with `useId` to the item context.
- **Options considered:** Generate paired IDs in `AccordionItem` and pass them through context, or require explicit IDs on child components; weighed ARIA consistency, ID stability, and API simplicity. Read `docs/advanced-hooks.md` → Layout and identity (`useId`) and Accessible widgets.
- **Decision & justification:** Generate paired IDs in `AccordionItem` with `useId` and pass them through context, so IDs are stable and unique, ARIA references stay paired, and consumers do not need to synchronize IDs manually.
- **Concepts explained:** `useId` generates stable IDs suitable for associating related accessible elements.
- **TODO:** Decide a testing strategy before behavior tests.

## 2026-12-07 — Choosing Accordion trigger navigation

- **Did:** Chose DOM querying through the root ref for locating enabled triggers; implementation has not started.
- **Options considered:** Register trigger refs in root context or query the root container; weighed DOM order with nested markup, disabled filtering, and registration cleanup. Read `docs/advanced-hooks.md` → Refs and the DOM and Accessible widgets.
- **Decision & justification:** Query through the root ref because it reflects current DOM order through arbitrary nesting, filters disabled buttons, and avoids maintaining a manual registry.
- **Concepts explained:** A root-owned ref can scope keyboard navigation to its own rendered triggers.
- **TODO:** Keyboard navigation, `loop` wrapping, and `Panel` are implemented; decide a testing strategy before behavior tests.

## 2026-12-07 — Implementing Accordion trigger

- **Did:** Added a native button trigger with expanded state, ARIA relationships, disabled handling, and ArrowUp/ArrowDown/Home/End focus navigation. `loop` controls wrapping and is off by default.
- **Options considered:** Used the previously chosen root-ref DOM query rather than manual ref registration; applied the recorded keyboard map and configurable wrapping decisions.
- **Decision & justification:** Query through the root ref because it reflects current DOM order through arbitrary nesting, filters disabled buttons, and avoids maintaining a manual registry.
- **Concepts explained:** Native buttons provide Enter/Space activation; arrow keys and Home/End move focus without toggling the item.
- **TODO:** Decide a testing strategy before behavior tests.

## 2026-12-07 — Implementing Accordion panel

- **Did:** Added a labelled `section` panel linked to its trigger; closed content stays mounted and is hidden.
- **Options considered:** Keep closed panel content mounted and hidden or conditionally unmount it; weighed preservation of internal state/DOM, effects, focus, and accessibility behavior. Read the WAI-ARIA Accordion pattern.
- **Decision & justification:** Keep panels mounted, because their internal state and DOM persist, effects do not restart on each toggle, and the hidden panel stays out of the accessibility tree and tab order.
- **Concepts explained:** A labelled `section` exposes the panel as a named region; `hidden` keeps closed content out of interaction and accessibility navigation.
- **TODO:** Choose the unit-testing strategy before adding Accordion behavior tests.

## 2026-12-07 — Choosing Accordion test coverage

- **Did:** Added four RTL tests for controlled/uncontrolled updates, callbacks, ARIA relationships, keyboard navigation, disabled-item skipping, wrapping, and nested accordions.
- **Options considered:** Use RTL for state, callbacks, ARIA, and basic keyboard navigation while reserving real focus for E2E; or keep RTL to state/ARIA and test nearly all keyboard behavior in E2E. Weighed jsdom's limits, browser fidelity, and fast feedback. Read `docs/README.md` → Vitest / RTL / user-event and Playwright.
- **Decision & justification:** Use RTL for state, callbacks, ARIA, and keyboard handlers, while E2E covers native focus and tab order, because jsdom is fast for component logic and a real browser verifies behavior it only approximates.
- **Concepts explained:** RTL verifies user-observable behavior in a DOM environment; browser tests are needed for native focus behavior.
- **TODO:** Choose the next component-kit slice; decide E2E scope when the browser-tested components are ready.

## 2026-12-07 — Choosing custom hooks as the next slice

- **Did:** Chose the custom-hooks library as the next part of the task.
- **Options considered:** Modal/popover, combobox, responsive filtered list, or custom hooks; weighed which required patterns to practice and what could later be reused. Read `docs/portals.md` and `docs/advanced-hooks.md` → Refs/Layout, Concurrent features, and custom hooks in `docs/README.md`.
- **Decision & justification:** Start with custom hooks because the tested Accordion patterns may inform reusable logic before building modal/popover and combobox.
- **Concepts explained:** A custom hook is a boundary for reused behavior, especially effects with cleanup, not automatically a wrapper around every component state pattern.
- **TODO:** Choose the first hook and its behavior/API boundary before implementation.

## 2026-12-07 — Choosing `useOnClickOutside`

- **Did:** Chose `useOnClickOutside` as the first reusable hook.
- **Options considered:** `useOnClickOutside` for overlay dismissal or `useMediaQuery` for responsive UI; weighed reuse, effect cleanup, and independent testability. Read `docs/advanced-hooks.md` and `docs/README.md` → custom hooks.
- **Decision & justification:** Start with `useOnClickOutside` because it can be reused by future overlays and dropdowns, encapsulates a document listener and cleanup, and can be tested independently for inside/outside clicks and unmounting.
- **Concepts explained:** Custom hooks should encapsulate reusable behavior and own effect cleanup rather than merely wrap component-specific state.
- **TODO:** Consider adding `useMediaQuery` as another reusable hook.

## 2026-12-09 — Implementing outside interaction detection

- **Did:** Implemented `useOnClickOutside` with an element ref, a document `pointerdown` listener, and a callback receiving the native event. Added three tests for outside events, inside events, and unmount cleanup.
- **Options considered:** Listen for `pointerdown` at the start of pointer interaction, or `click` after activation; weighed mouse/touch/stylus coverage, timing, and keyboard activation. Read `docs/advanced-hooks.md` → Refs and the DOM and custom hooks.
- **Decision & justification:** Use `pointerdown` because it works consistently for mouse, touch, and stylus, responds at the start of the press, and stays distinct from keyboard activation through `click`.
- **Concepts explained:** The hook takes an element ref and calls the callback with the native event when the pointer event occurs outside the referenced element.
- **TODO:** Consider adding `useMediaQuery` as another reusable hook.

## 2026-12-09 — Choosing the next component slice

- **Did:** Chose modal/popover as the next component-kit slice.
- **Options considered:** Add `useMediaQuery` as another reusable hook or move to modal/popover and use the completed `useOnClickOutside`; weighed hook-library breadth against applying the existing hook in a component. Read `docs/advanced-hooks.md` → custom hooks / Layout and identity and `docs/portals.md`.
- **Decision & justification:** Move to modal/popover because using the completed `useOnClickOutside` in a real component checks whether the hook fits its intended practical use.
- **Concepts explained:** A custom hook can be validated through both isolated unit tests and use in a consuming component.
- **TODO:** Determine how the chosen modal will meet the task's `useLayoutEffect` measurement/positioning requirement.

## 2026-12-09 — Choosing the overlay type

- **Did:** Chose a modal dialog as the next overlay component.
- **Options considered:** A backdrop modal with focus management or an anchor-positioned popover; weighed use case, focus trap/return focus, and anchor measurement. Read `docs/portals.md` and `docs/advanced-hooks.md` → Refs and the DOM / Layout and identity.
- **Decision & justification:** Choose a modal dialog with Portal, backdrop, Escape/outside dismissal, and focus management to practice accessibility and portals without anchor-coordinate complexity.
- **Concepts explained:** A modal and an anchored popover have different focus and positioning responsibilities; the assignment also requires measuring or positioning with `useLayoutEffect`.
- **TODO:** Decide the modal API and open-state ownership before implementation.

## 2026-12-09 — Choosing modal measurement behavior

- **Did:** Chose viewport-aware dialog measurement for the modal.
- **Options considered:** Keep the modal and measure dialog/viewport dimensions to constrain long content, or switch to an anchored popover and measure its trigger; weighed supported content layout and whether measurements affect placement. Read `docs/portals.md` → Positioning / measurement and `docs/advanced-hooks.md` → Layout and identity.
- **Decision & justification:** Keep the modal and measure the dialog and viewport with `useLayoutEffect` to constrain height and enable internal scrolling for long content without a visual layout jump.
- **Concepts explained:** `useLayoutEffect` runs after DOM commit but before paint, so measured layout can be applied before the user sees the result.
- **TODO:** Decide how modal open state is owned before implementation.

## 2026-12-09 — Choosing the modal API

- **Did:** Chose a compound API for the modal.
- **Options considered:** A single props-driven component or separate compound Trigger/Content parts; weighed composition flexibility, trigger/dialog association, and focus/close responsibilities. Read `docs/advanced-hooks.md` → Composition patterns and `docs/portals.md` → Modal structure.
- **Decision & justification:** Use a compound API because it allows flexible composition, shares trigger/return-focus/close behavior through modal context, and keeps component contracts extensible.
- **Concepts explained:** Compound parts can share open state and actions through a provider while leaving placement of content to the consumer.
- **TODO:** Decide modal focus behavior and portal structure before implementation.

## 2026-12-09 — Choosing modal state ownership

- **Did:** Chose support for both controlled and uncontrolled open state.
- **Options considered:** Controlled only, uncontrolled only, or both; weighed parent-driven open/close, initial state, and complexity. Read `docs/advanced-hooks.md` → Sharing State Between Components and `docs/portals.md` → State Management.
- **Decision & justification:** Support both `open`/`onOpenChange` and `defaultOpen`, so parents can control the dialog while simple uses avoid extra state plumbing, with the complexity isolated in `Modal.Root`.
- **Concepts explained:** In controlled mode the parent must reflect requested changes back through `open`; in uncontrolled mode the root owns the state.
- **TODO:** Decide Tab-trap mechanics and portal structure before implementation.

## 2026-12-09 — Choosing modal initial focus

- **Did:** Chose to focus the first appropriate focusable target on open, falling back to the dialog container.
- **Options considered:** Focus the dialog container or focus the first focusable descendant with a container fallback; weighed long/structured content, context, and interaction readiness. Read `docs/portals.md` → Accessibility and WAI-ARIA Dialog Pattern; `docs/advanced-hooks.md` → Refs and the DOM.
- **Decision & justification:** Focus the first suitable focusable target with a container fallback, to provide immediate keyboard access to controls while remaining reliable when no interactive child exists.
- **Concepts explained:** Focus placement is managed through refs; a dialog container can serve as a fallback programmatic focus target.
- **TODO:** Decide the portal mount point before implementation.

## 2026-12-09 — Choosing modal focus-trap mechanics

- **Did:** Chose keydown boundary handling for the modal's Tab focus trap.
- **Options considered:** Handle Tab/Shift+Tab at the boundaries in `keydown`, or add focusable sentinels around the content; weighed dynamic children, tabbable-target discovery, DOM complexity, and predictable navigation. Read `docs/portals.md` → Accessibility / WAI-ARIA Dialog Pattern.
- **Decision & justification:** Use keydown boundary handling to avoid extra sentinel nodes, account for changing content, and keep navigation predictable at the dialog boundaries.
- **Concepts explained:** A focus trap can intercept Tab only at the first/last tabbable element while preserving native Tab movement between interior elements.
- **TODO:** Decide the public compound-part breakdown before implementation.

## 2026-12-09 — Choosing modal portal mount point

- **Did:** Chose `document.body` as the modal Portal target.
- **Options considered:** Mount directly into `document.body` or add a dedicated `#modal-root`; weighed overlay stacking/isolation and app setup complexity. Read `docs/portals.md` → Mount Points and reviewed the existing `index.html`.
- **Decision & justification:** Use `document.body` because it avoids manual HTML setup, escapes ancestor layout/overflow constraints, and works without extra configuration.
- **Concepts explained:** A Portal renders outside the component's DOM ancestry while remaining part of its React tree.
- **TODO:** Decide how modal content receives its accessible name before implementation.

## 2026-12-09 — Choosing modal compound parts

- **Did:** Chose an integrated `Modal.Content` part to manage Portal, backdrop, dialog, and focus/ARIA behavior, alongside Root, Trigger, and Close.
- **Options considered:** Let Content integrate Portal/overlay behavior or expose separate Portal and Overlay parts; weighed layout control against API complexity and risk of accessibility/focus misconfiguration. Read `docs/advanced-hooks.md` → Composition patterns and `docs/portals.md` → Portal accessibility/state.
- **Decision & justification:** Keep Portal and backdrop inside Content to centralize accessibility and focus behavior and reduce opportunities for consumer misconfiguration.
- **Concepts explained:** Compound APIs can expose useful composition while keeping tightly coupled accessibility behavior inside one part.
- **TODO:** Sketch the Modal parts, context, refs, and behavior flow before implementation.

## 2026-12-09 — Choosing modal accessible naming

- **Did:** Chose a required `Modal.Title` part to name the dialog.
- **Options considered:** Generate a title ID through a compound Title part and connect it with `aria-labelledby`, or require `aria-label` directly on Content; weighed visible title semantics, layout flexibility, and reliable ARIA wiring. Read `docs/portals.md` → Accessibility / WAI-ARIA Dialog Pattern.
- **Decision & justification:** Use `Modal.Title` with a `useId`-generated `aria-labelledby` relationship so the dialog has a visible, flexibly placed heading with automatically synchronized IDs.
- **Concepts explained:** A dialog's accessible name can be provided by a visible title referenced by `aria-labelledby`.
- **TODO:** Implement Modal incrementally, starting with Root/context, then parts and behavior tests.

## 2026-12-09 — Planning the modal state and focus flow

- **Did:** Sketched `Modal.Root`, `Trigger`, `Content`, `Title`, and `Close`; Root owns controlled/uncontrolled open state and context, Trigger stores the opener ref, Content owns Portal, measurement, outside/Escape dismissal, focus trap, and focus restoration.
- **Options considered:** Follow the already chosen compound API, both state modes, body Portal, viewport-aware measurement, first-focusable initial focus with fallback, keydown boundary trapping, and a context-linked visible Title.
- **Decision & justification:** Student plan — Root shares state and actions; refs track trigger and content; open mounts/measures/focuses Content; close requests hide it and restore focus to the trigger.
- **Concepts explained:** The plan separates state ownership at the root from DOM-dependent behavior in the portal content.
- **TODO:** Implement Modal parts and behavior tests.

## 2026-12-09 — Implementing modal root state

- **Did:** Added `ModalRoot`, its shared context, and mutually exclusive controlled/uncontrolled prop types, including IDs and refs needed by later parts.
- **Options considered:** Follow the chosen both-modes state contract; Root owns the provider and internal state only when `open` is absent.
- **Decision & justification:** Support both controlled and uncontrolled modes, so parents can control the dialog while simple uses avoid extra state plumbing, with the complexity isolated in `Modal.Root`.
- **Concepts explained:** Descendants consume Root's context; controlled requests notify the parent, while uncontrolled requests update internal state and optionally notify.
- **TODO:** Implement remaining parts and behavior tests.

## 2026-12-09 — Choosing modal trigger semantics

- **Did:** Chose a native button for `Modal.Trigger`.
- **Options considered:** Always render a native button or allow a custom element through an `asChild`-style API; weighed built-in keyboard/ARIA semantics, custom-element integration, and prop/ref/type complexity. Read `docs/advanced-hooks.md` → Composition patterns and `docs/portals.md` → Accessibility.
- **Decision & justification:** Use a native button to retain built-in keyboard and ARIA behavior without complex prop/ref merging or generic element types.
- **Concepts explained:** Native buttons are keyboard-operable by default; the Trigger will associate itself with the dialog and capture the opener for focus return.
- **TODO:** Implement remaining Modal parts and behavior tests.

## 2026-12-09 — Implementing modal trigger

- **Did:** Added `ModalTrigger` as a native button, connected it to Root state, saved its ref as the focus-return target, and wired dialog ARIA attributes. Added controlled and uncontrolled RTL tests.
- **Options considered:** Followed the selected native-button Trigger, both-mode state, and context-shared opener/content IDs.
- **Decision & justification:** Use a native button to retain built-in keyboard and ARIA behavior without complex prop/ref merging or generic element types.
- **Concepts explained:** `aria-haspopup`, `aria-expanded`, and `aria-controls` expose the trigger/dialog relationship; controlled activation notifies the parent without changing local ownership.
- **TODO:** Implement remaining Modal parts and behavior tests.

## 2026-12-09 — Choosing modal title heading level

- **Did:** Chose configurable heading levels for `Modal.Title`, defaulting to `h2`.
- **Options considered:** Always render `h2` or allow `h1`–`h6`; weighed page heading outline, reuse in different locations, and API/type complexity. Read `docs/portals.md` → Accessibility / WAI-ARIA Dialog Pattern.
- **Decision & justification:** Support an `h1`–`h6` level with `h2` as the default, preserving the convenient default while allowing the page's heading structure to determine the appropriate level.
- **Concepts explained:** The dialog's accessible name remains tied to the title ID independent of which heading level renders it.
- **TODO:** Implement Close and Content and add behavior tests.

## 2026-12-09 — Implementing modal title

- **Did:** Added `ModalTitle` with a generated ID and a configurable heading level (`h1`–`h6`, default `h2`); added tests for the default and override.
- **Options considered:** Followed the selected configurable-heading API and root-provided title ID.
- **Decision & justification:** Support heading levels `h1`–`h6` with `h2` as default, preserving the convenient default while allowing the page's heading structure to determine the appropriate level.
- **Concepts explained:** The title ID is generated once at the root and can be referenced by dialog content through context.
- **TODO:** Implement Content and add full modal behavior tests.

## 2026-12-09 — Choosing modal close semantics

- **Did:** Chose a native button for `Modal.Close`.
- **Options considered:** Always render a native button or allow a custom element through an extra API; weighed built-in keyboard behavior, form safety, integration flexibility, and prop/ref/type complexity. Read `docs/portals.md` → Accessibility / WAI-ARIA Dialog Pattern.
- **Decision & justification:** Use a native `button type="button"` to guarantee keyboard-operable close behavior and avoid unintended form submission without complex ref/handler/type merging.
- **Concepts explained:** `type="button"` prevents a close control inside a form from submitting it.
- **TODO:** Implement Content and add full modal behavior tests.

## 2026-12-09 — Implementing modal close

- **Did:** Added `ModalClose` as a native button that requests `setOpen(false)` through root context; added an RTL test for close notification and button type.
- **Options considered:** Followed the selected native-button close control and shared root action.
- **Decision & justification:** Use a native `button type="button"` to guarantee keyboard-operable close behavior and avoid unintended form submission without complex ref/handler/type merging.
- **Concepts explained:** The close part requests a state transition; controlled roots notify the parent and wait for the prop to update.
- **TODO:** Decide the dialog element and implement Content with full behavior tests.

## 2026-12-09 — Choosing modal focus restoration

- **Did:** Chose the Trigger ref as the primary return-focus target, with the previously focused element as fallback for parent-controlled opens.
- **Options considered:** Restore focus only to `Modal.Trigger` or also save `document.activeElement` for controlled opens without the compound Trigger; weighed restoration correctness and fallback complexity. Read `docs/portals.md` → Accessibility / WAI-ARIA Dialog Pattern and `docs/advanced-hooks.md` → Refs and the DOM.
- **Decision & justification:** Use both the Trigger ref and a saved-active-element fallback, so focus returns correctly after Trigger activation or parent-driven opening without complicating the main flow.
- **Concepts explained:** `document.activeElement` can capture the opener when a controlled state change mounts content; the Trigger ref provides the explicit compound API target.
- **TODO:** Implement Content and test Portal, measurement, dismissal, and focus behavior.

## 2026-12-09 — Choosing the modal dialog element

- **Did:** Chose a `<div role="dialog" aria-modal="true">` with explicit focus management.
- **Options considered:** A role-based div with manual focus handling or native `<dialog>` with its modal API; weighed built-in browser focus behavior, the chosen Tab-trap design, and Portal/state synchronization. Read `docs/portals.md` → Accessibility / WAI-ARIA Dialog Pattern and `docs/advanced-hooks.md` → Refs and the DOM.
- **Decision & justification:** Use a role-based div and manual focus trap to align with the chosen focus behavior and avoid synchronizing native dialog state with `Modal.Root`.
- **Concepts explained:** A custom role-based modal must implement its own focus placement, trapping, and restoration.
- **TODO:** Verify Modal's full public API and decide E2E coverage.

## 2026-12-09 — Implementing modal content

- **Did:** Added portal-rendered dialog content with backdrop, title association, viewport-aware max-height and scrolling, initial and restored focus, Tab trapping, Escape/outside dismissal, and RTL tests. Updated `useOnClickOutside` to use the latest callback without reattaching its document listener; exposed the selected compound API through `Modal`.
- **Options considered:** Followed the selected role-based dialog, integrated body Portal, layout-effect measurement, keydown boundary trap, `Modal.Title`, Trigger/previous-focus restoration, and `useOnClickOutside`.
- **Decision & justification:** Use a role-based div and manual focus trap to align with the chosen focus behavior and avoid synchronizing native dialog state with `Modal.Root`.
- **Concepts explained:** The Content layer only mounts while open, so outside/keyboard listeners clean up with the portal; `useLayoutEffect` measures available height before paint, while focus is trapped using current tabbable descendants.
- **TODO:** Choose the Modal showcase interaction; then author and run the Playwright journey.

## 2026-12-09 — Choosing Modal showcase before E2E

- **Did:** Chose to integrate Modal into the showcase before browser testing.
- **Options considered:** Add Modal to the showcase and then exercise it in Playwright, or continue implementing kit components before showcase/E2E integration; weighed early browser validation against temporary showcase work. Read `docs/TASK.md` → Features 7/9 and `docs/README.md` → Playwright.
- **Decision & justification:** Integrate Modal now because browser testing can validate Portal, layout measurement, and keyboard focus while future showcase sections can be added independently.
- **Concepts explained:** Browser E2E verifies behavior that jsdom cannot fully reproduce; the showcase provides a real user path for those checks.
- **TODO:** Student authors the planned keyboard-first Playwright journey and runs it against the built app.

## 2026-12-09 — Choosing the Modal showcase interaction

- **Did:** Chose an uncontrolled Modal showcase with a trigger, long dialog content, two form controls, and a close button; implemented that section in `App`.
- **Options considered:** Demonstrate the short uncontrolled compound flow or show App-owned controlled state and external controls; weighed focus journey visibility against parent-controlled composition. Read `docs/TASK.md` → Features 7/9 and `docs/advanced-hooks.md` → Sharing State Between Components.
- **Decision & justification:** Use the uncontrolled compound flow to show Root/Trigger/Content/Title/Close in a keyboard-first overlay journey without extra App state.
- **Concepts explained:** The demo's native select and checkbox provide meaningful focusable controls for observing initial focus and Tab wrapping.
- **TODO:** Student authors the planned Playwright journey and checks actual browser focus/scroll behavior.

## 2026-12-09 — Implementing the Modal showcase

- **Did:** Added an uncontrolled compound Modal demo with long session-parameter content, a select, checkbox, and close control; added an App test for its trigger. Validation: 20 unit tests, build, lint, format, and the existing Playwright smoke test pass.
- **Options considered:** Followed the selected uncontrolled demo and keyboard-first browser journey plan.
- **Decision & justification:** Use the uncontrolled compound flow to show Root/Trigger/Content/Title/Close in a keyboard-first overlay journey without extra App state.
- **Concepts explained:** The dialog's long content exercises measured height and inner scrolling; native form controls provide meaningful Tab stops.
- **TODO:** Student authors the focused Playwright specs and checks actual browser focus/scroll behavior.

## 2026-12-09 — Choosing Modal E2E spec structure

- **Did:** Chose multiple focused Playwright tests sharing a keyboard-first modal opening step.
- **Options considered:** One complete keyboard-first journey or shorter tests divided by behavior; weighed end-to-end realism against failure localization and repeated setup. Read `docs/README.md` → Playwright.
- **Decision & justification:** Use focused tests so each checks one invariant while sharing keyboard opening; a viewport/scroll failure stays distinct from Tab/Escape/focus-return failures.
- **Concepts explained:** Focused browser tests help localize failures without dropping realistic keyboard interaction.
- **TODO:** Student authors the focused Playwright specs and checks actual browser focus/scroll behavior.

## 2026-12-10 — Writing focused Modal Playwright scenarios

- **Did:** Added independent browser tests for keyboard opening, forward/backward Tab wrapping, Escape with focus return, and outside-pointer closing with focus return.
- **Options considered:** Separate focused tests or one continuous end-to-end journey; weighed failure localization and setup simplicity against continuous flow coverage. Read `docs/README.md` → Playwright / Keyboard and `docs/TASK.md` → Feature 9.
- **Decision & justification:** Use separate short tests because they localize failures faster and simplify debugging, while each test keeps its own realistic keyboard-first setup.
- **Concepts explained:** Role-based dialog/combobox/button locators can express the accessible behavior independently of implementation details.
- **TODO:** Run the focused suite against the production build and adjust only selectors or behavior that the browser verification disproves.

## 2026-12-10 — Fixing outside-click focus restoration

- **Did:** Updated Modal content cleanup to defer focus restoration until after the browser finishes the outside pointer event.
- **Options considered:** Call `preventDefault()` in the outside-click hook or defer the Modal's focus restoration; weighed generic-hook side effects against preserving browser pointer behavior. Read `docs/advanced-hooks.md` → Refs and `docs/portals.md` → Portal Accessibility.
- **Decision & justification:** Defer focus restoration in Modal cleanup, because it keeps `useOnClickOutside` reusable and gives the browser time to finish its pointer action before restoring focus to the trigger.
- **Concepts explained:** Pointer default actions can move focus after React's unmount cleanup, so a delayed focus call can restore the intended keyboard position reliably.
- **TODO:** Re-run the focused Playwright suite and confirm outside-click focus return in Chromium.

## 2026-12-10 — Defining the useMediaQuery API

- **Did:** Chose the public API, environment boundary, and RTL testing approach.
- **Options considered:** Return a boolean or `MediaQueryList`; support browser-only use or an SSR-safe environment; test with `renderHook` and a mocked `matchMedia` or through a consuming component. Weighed consumer needs, target runtime, and direct hook/lifecycle coverage. Read `docs/advanced-hooks.md` → custom hooks / `useSyncExternalStore` and `docs/README.md` → Custom-hook boundaries / Unit testing strategy.
- **Decision & justification:** Return a boolean because consumers usually need whether the media query matches, not the raw `MediaQueryList`; target the browser because this is a client-side Vite app; use `renderHook` with mocked `matchMedia` to test the boolean, query changes, and listener lifecycle directly.
- **Concepts explained:** A custom hook can expose a small consumer-facing value while encapsulating subscription mechanics.
- **TODO:** First-render behavior and subscription lifecycle are recorded below.

## 2026-12-10 — Defining useMediaQuery subscription behavior

- **Did:** Implemented `useMediaQuery(query): boolean` with `useSyncExternalStore`; added RTL tests for the initial match, change events, query replacement, and listener cleanup.
- **Options considered:** Read the current `matchMedia(query).matches` synchronously or return `false` until an effect synchronizes; weighed first-render accuracy against effect-driven synchronization. Read `docs/advanced-hooks.md` → custom hooks / `useSyncExternalStore`.
- **Decision & justification:** Read the current match synchronously and use `useSyncExternalStore` for snapshot/subscription lifecycle, because the browser exposes `matchMedia` before subscription and this avoids an extra render or UI flash.
- **Concepts explained:** `useSyncExternalStore` coordinates reading a current snapshot with subscribing to updates and replacing the subscription when its inputs change.
- **TODO:** The new hook tests, build/type-check, lint, and formatting checks pass. The full unit suite still fails on the Modal outside-click focus-restoration assertion; that test also fails when run alone.

## 2026-12-10 — Choosing Combobox state ownership

- **Did:** Recorded the state ownership model for the Combobox; implementation has not started.
- **Options considered:** Controlled only, uncontrolled only, or support both; weighed parent access to the selected value, standalone use, and API complexity. Read `docs/advanced-hooks.md` → Composition patterns → Sharing State Between Components.
- **Decision & justification:** Support both controlled and uncontrolled modes, because the Combobox should work with an external source of truth in forms and independently in standalone scenarios, while keeping one internal state model.
- **Concepts explained:** Controlled and uncontrolled modes differ in who owns the selected value; a shared component API can support both modes without duplicating its behavior.
- **TODO:** Decide the Combobox API shape and imperative actions before implementation.

## 2026-12-10 — Choosing Combobox imperative actions

- **Did:** Recorded the minimum public imperative handle for the Combobox; implementation has not started.
- **Options considered:** Expose `focus()` only, expose both `focus()` and `reset()`, or define another small action set; weighed genuine external DOM actions against behavior expressible through props and state. Read `docs/advanced-hooks.md` → Refs and the DOM.
- **Decision & justification:** Expose `focus()` only, because programmatic focus is the genuine imperative DOM action, while reset, filtering, and opening can remain declarative.
- **Concepts explained:** An imperative handle should expose a narrow action API for operations that cannot be represented naturally as declarative state.
- **TODO:** Decide the Combobox API shape before implementation.

## 2026-12-10 — Choosing the Combobox API shape

- **Did:** Selected a compound-component API for the Combobox; implementation has not started.
- **Options considered:** A props-driven component, compound components sharing state, or another design; weighed composition flexibility, state sharing, discoverability, and type safety. Read `docs/advanced-hooks.md` → Composition patterns.
- **Decision & justification:** Use compound components to keep the library architecture consistent with Modal, separate the input and options-list responsibilities, and allow flexible markup while retaining strict types and ARIA wiring.
- **Concepts explained:** Compound components can divide responsibilities while sharing state through context.
- **TODO:** Sketch the component parts, state flow, keyboard behavior, and focused RTL coverage before implementation.

## 2026-12-10 — Planning the Combobox behavior

- **Did:** Outlined `Root`, `Input`, `List`, `Option`, and `Empty` parts; Root will coordinate selected value, list visibility, and active option, while Input handles filtering, keyboard navigation, and combobox ARIA attributes.
- **Options considered:** Shared context for compound parts, with keyboard selection, stable generated IDs, and RTL assertions on user-visible behavior. Read `docs/advanced-hooks.md` → Composition patterns, Refs and the DOM, and Accessible widgets → Combobox.
- **Decision & justification:** Use a shared Root context; the input and list have separate responsibilities, while context keeps selection, active-descendant, and ARIA relationships coherent. Keyboard interaction will include ArrowUp/ArrowDown, Home/End, Enter, Escape, and native Tab.
- **Concepts explained:** `aria-activedescendant` can identify the currently active option while DOM focus stays in the input; generated IDs tie the input to its list and active option.
- **TODO:** Confirm whether list visibility is externally controlled and how options expose their searchable labels before implementation.

## 2026-12-10 — Choosing Combobox open-state ownership

- **Did:** Chose internal ownership for the Combobox list's open state.
- **Options considered:** Keep `open` internal to Root, support controlled and uncontrolled `open` props, or defer external control; weighed parent-driven visibility needs against coupling with input and keyboard behavior. Read `docs/advanced-hooks.md` → Composition patterns → Sharing State Between Components.
- **Decision & justification:** Keep `open` internal because it is coupled to input, focus, and navigation; external control without a current need would add API complexity and risk desynchronization.
- **Concepts explained:** State with no external consumer can stay local to the component's shared Root state.
- **TODO:** Choose the typed searchable-label contract for options before implementation.

## 2026-12-10 — Choosing the Combobox option text contract

- **Did:** Chose how options provide searchable text; implementation has not started.
- **Options considered:** Use string children as the label, require a separate label/text prop for all options, or use a hybrid contract; weighed concise JSX, custom option markup, and reliable filtering/accessibility. Read `docs/advanced-hooks.md` → Composition patterns and Accessible widgets → Combobox.
- **Decision & justification:** Use optional `textValue` with fallback to string/number children, and warn in development when complex children omit `textValue`, because this keeps simple options concise while making rich options' search text explicit.
- **Concepts explained:** Display content and searchable text can be separated when an option contains rich markup.
- **TODO:** Student authors the initial public Combobox types and API draft for review before component behavior is implemented.

## 2026-12-10 — Choosing the Combobox value type

- **Did:** Chose a shared `string | number` value domain and a controlled/uncontrolled discriminated prop model; implementation has not started.
- **Options considered:** Restrict values to strings, allow strings or numbers, or define another model; weighed common identifier formats, type precision, and consistency between Root and Option. Compared Root ownership props with `src/components/Accordion/Accordion.types.ts`.
- **Decision & justification:** Use `string | number` to support string keys and numeric IDs without casts, while using mutually exclusive controlled/uncontrolled props and requiring `onValueChange` for controlled values.
- **Concepts explained:** A discriminated prop union can reject conflicting ownership props; separate generics on compound parts are not automatically tied together by JSX children.
- **TODO:** Decide whether Root/Option type consistency should be enforced through a more complex API or represented as a shared runtime value domain.

## 2026-12-10 — Setting the Combobox type guarantee

- **Did:** Chose a shared `string | number` type domain without claiming that JSX compound children enforce one concrete primitive type across Root and Option.
- **Options considered:** Keep the practical common type domain and validate behavior at runtime, or add API/type complexity to pursue a stronger cross-part generic constraint; weighed ease of use against the guarantee TypeScript can actually provide. Read `docs/advanced-hooks.md` → Composition patterns.
- **Decision & justification:** Use the common domain and verify option/value correspondence through component behavior and tests, because that honestly matches the compile-time guarantee without unnecessary API complexity.
- **Concepts explained:** An optional phantom marker does not constrain a separate child component's generic type.
- **TODO:** Add the public types file, then review the shared context shape before implementing interaction behavior.

## 2026-12-10 — Defining the Combobox public types

- **Did:** Added public types for Root, Input, List, Option, Empty, and the `focus()` handle. TypeScript, Oxlint, and Oxfmt checks pass.
- **Options considered:** Keep controlled and uncontrolled modes mutually exclusive, use a shared `string | number` value domain, and separate searchable text from rendered option content. Read `docs/advanced-hooks.md` → Composition patterns and Refs and the DOM.
- **Decision & justification:** Use a discriminated Root value-props union, keep the same broad value domain for Option, and leave cross-part consistency to component behavior and tests.
- **Concepts explained:** Native element props can be reused while omitting attributes whose semantics the component owns.
- **TODO:** Student sketches the shared context contract before Root state and interaction behavior are implemented.

## 2026-12-10 — Planning Combobox query and option registration

- **Did:** Chose Input-owned query state with `onInputValueChange` notifications and context registration for mounted Option parts.
- **Options considered:** Local or controlled/uncontrolled query; option registration, child traversal, or a separate collection; weighed API complexity, nesting/conditional rendering, order, and disabled options. Read `docs/advanced-hooks.md` → Composition patterns and Accessible widgets → Combobox.
- **Decision & justification:** Keep query local to Input and register Option parts through context, because input and filtering stay colocated while Root can learn the current nested option set without fragile child traversal or duplicate data.
- **Concepts explained:** Compound children can report their metadata to a shared context as they mount and unmount.
- **TODO:** Resolve the shared query flow, then define context fields and registration lifecycle.

## 2026-12-10 — Choosing Combobox query ownership

- **Did:** Moved query ownership to Root context so sibling parts share one current filter value.
- **Options considered:** Keep query local to Input and publish it to siblings, let Root context own it, or defer filtering; weighed a single source of truth against synchronization complexity and sibling access. Read `docs/advanced-hooks.md` → Composition patterns → Sharing State Between Components.
- **Decision & justification:** Let Root context own query because filtering, navigation, and the sibling Input/List/Option/Empty parts then use one value without extra synchronization channels.
- **Concepts explained:** Context makes state available to sibling compound parts under a shared Root.
- **TODO:** Implement Root state and option registration using the context contract.

## 2026-12-10 — Choosing the Combobox matching rule

- **Did:** Chose case-insensitive substring matching for option filtering.
- **Options considered:** Case-insensitive substring, case-insensitive prefix, exact match, or another rule; weighed expected partial-input behavior, breadth of results, and test predictability. Read `docs/advanced-hooks.md` → Accessible widgets → Combobox.
- **Decision & justification:** Use case-insensitive substring matching because users can search by part of a word or phrase without being restricted to prefixes, while keeping matching predictable.
- **Concepts explained:** Filtering uses an option's `textValue` when available and a simple string child otherwise.
- **TODO:** Implement Root state and registration lifecycle, then connect the compound parts and RTL behavior tests.

## 2026-12-10 — Drafting Combobox value ownership logic

- **Did:** Drafted controlled/uncontrolled value selection and a commit function; normalized the initial uncontrolled value to `null`. The snippet has not yet been integrated.
- **Options considered:** Start with value ownership, option registration lifecycle, or filtering helpers; weighed which behavior is most isolated and easiest to validate. Read `src/components/Accordion/Accordion.tsx` and `docs/advanced-hooks.md` → Sharing State Between Components.
- **Decision & justification:** Start with controlled/uncontrolled value handling because it is the most isolated and foundational state layer.
- **Concepts explained:** `null` is a valid controlled empty value, while `undefined` distinguishes the uncontrolled mode.
- **TODO:** Integrate the value state into Root and verify that changing `defaultValue` after mount does not overwrite internal state.

## 2026-12-10 — Choosing Combobox RTL strategy

- **Did:** Chose behavior-focused RTL tests for the public compound API; tests have not been implemented.
- **Options considered:** Test public behavior with `userEvent` and role/ARIA assertions, also test focused internal lifecycle details, or use another strategy; weighed user-visible guarantees, jsdom capabilities, and coupling to implementation. Read `docs/README.md` → Unit testing strategy and `docs/advanced-hooks.md` → Accessible widgets → Combobox.
- **Decision & justification:** Test public behavior with keyboard events, roles, ARIA, focus, and controlled rerenders because those match user/screen-reader experience and avoid coupling to the option registry implementation.
- **Concepts explained:** RTL can verify keyboard events, DOM focus, and ARIA state without asserting internal context structure.
- **TODO:** Implement Root and compound parts before writing the selected behavior tests.

## 2026-12-10 — Recording remaining Combobox scope

- **Did:** No Combobox E2E scope or Playwright structure was selected in this slice.
- **Options considered:** E2E scope was not presented because the current request is limited to the component and RTL tests.
- **Decision & justification:** Unresolved (not student's call) — the E2E decision was not asked or reached in this RTL-focused slice.
- **Concepts explained:** RTL is the selected validation layer for this request; browser-level E2E remains a separate decision.
- **TODO:** Revisit E2E scope if browser coverage is requested.

## 2026-12-10 — Defining the Combobox context contract

- **Did:** Added `ComboboxContextValue`, the registered-option record and movement actions, plus a guarded context hook. TypeScript, Oxlint, and Oxfmt checks pass.
- **Options considered:** Keep shared state and operations in the Root context versus allowing each compound part to coordinate independently; considered option mount/unmount, prop updates, disabled state, and focus/ARIA relationships. Read `src/components/Accordion/Accordion.context.ts` and `docs/advanced-hooks.md` → Composition patterns / Accessible widgets → Combobox.
- **Decision & justification:** Use Root context as the shared contract; each Option registers and cleans up its own metadata, while active-descendant IDs change without moving DOM focus away from Input.
- **Concepts explained:** Stable IDs connect ARIA relationships, and the active option can be communicated through `aria-activedescendant` while the input retains DOM focus; the guarded hook catches compound parts rendered outside Root.
- **TODO:** Implement Root state and registration lifecycle, then connect the compound parts and RTL behavior tests.

## 2026-12-10 — Scoping the Combobox Root implementation

- **Did:** Added `ComboboxRoot` with controlled/uncontrolled value commits, query filtering, option registration and cleanup, visibility checks, and active-option movement/selection. TypeScript, Oxlint, Oxfmt, and the production build pass.
- **Options considered:** Implement value-state only and temporarily narrow the context, or implement value-state together with option registration, filtering, and active-option operations; weighed keeping the established context type intact against separating state logic from UI and accessibility work.
- **Decision & justification:** Implement the complete Root contract without temporarily narrowing its types, while keeping state separate from UI, ARIA, and the imperative handle, so value, filtering, and `activeOptionId` transitions can be verified before building Input/List/Option and RTL tests.
- **Concepts explained:** `undefined` distinguishes uncontrolled ownership from a controlled `null` value; the initial `defaultValue` seeds internal state once.
- **TODO:** Implement Input/List/Option, keyboard wiring and ARIA; add the `focus()` imperative handle and behavior-focused RTL tests.

## 2026-12-10 — Note

Student asked to implement the remaining Combobox features together; kept the work to one coached slice and continued with the Input interaction decision.

## 2026-12-10 — Choosing Combobox arrow-key boundary behavior

- **Did:** Recorded that ArrowUp/ArrowDown stop at the first and last enabled matching option.
- **Options considered:** Stop at either end or wrap to the opposite end; weighed predictable filtered-list navigation, `aria-activedescendant` behavior, and the WAI-ARIA combobox pattern. Read `docs/advanced-hooks.md` → Accessible widgets → Combobox.
- **Decision & justification:** Stop at the first/last option because the student expects linear filtered-list navigation to remain predictable, with no surprising jump across the list, alongside Home/End navigation.
- **Concepts explained:** Home and End provide direct navigation to list boundaries; ArrowUp/ArrowDown move linearly while the input retains DOM focus.
- **TODO:** Implement the Input keyboard and ARIA behavior; handle, compound parts, and RTL tests remain separate steps.

## 2026-12-10 — Planning Combobox Input interactions

- **Did:** Added `ComboboxInput` with controlled query display, the selected keyboard behavior, generated fallback ID, and ARIA wiring to Root context. The input ref and caller `onKeyDown` are preserved; component-owned semantic props are excluded from its public type. TypeScript, Oxlint, Oxfmt, and the production build pass.
- **Options considered:** Handle arrows only while open or open-and-activate from the closed state; connect ARIA attributes to Root context values while retaining native input behavior where appropriate. Read `docs/advanced-hooks.md` → Accessible widgets → Combobox.
- **Decision & justification:** Open and activate the first/last option on ArrowDown/ArrowUp when closed, clamp movement while open, and preserve native Home/End caret behavior while closed; this keeps filtered-list navigation linear without disrupting text editing.
- **Concepts explained:** DOM focus remains on the input while `aria-activedescendant` communicates the active option.
- **TODO:** Add List/Option and Empty parts; implement the imperative handle and RTL tests in later steps.

## 2026-12-10 — Choosing closed-popup Home/End behavior

- **Did:** Chose native caret movement for Home/End while the popup is closed; when open, those keys move the active option to the first/last enabled match.
- **Options considered:** Preserve native caret behavior while closed, use Home/End to move the active option in either state, or defer; weighed text editing expectations and combobox behavior. Read `docs/advanced-hooks.md` → Accessible widgets → Combobox.
- **Decision & justification:** Preserve native caret movement when closed because the user may be editing text; Home/End should navigate options only while the popup is open.
- **Concepts explained:** The same key can retain native text-editing behavior while closed and control the option list while open.
- **TODO:** Implement the Input keyboard and ARIA behavior; imperative handle and RTL tests remain separate steps.

## 2026-12-10 — Note

Student asked to implement the remaining Combobox handle, compound parts, and RTL tests together; kept the work to one coached slice and returned to choosing the next implementation step.

## 2026-12-10 — Choosing the next Combobox slice

- **Did:** Selected List/Option/Empty as the next implementation slice before the imperative handle and full behavior tests.
- **Options considered:** Complete the compound parts first or wire `focus()` with a focused RTL test first; weighed which slice enables broader behavior verification and can be isolated. Read `docs/advanced-hooks.md` → Composition patterns / Accessible widgets → Combobox, Refs and the DOM, and `docs/README.md` → Unit testing strategy.
- **Decision & justification:** Implement List/Option/Empty first because the parts enable a complete display, navigation, and selection cycle, while the handle alone cannot exercise the full widget.
- **Concepts explained:** Tests of the full widget need the public compound parts to render actual options and empty state.
- **TODO:** Implement the selected parts, then return to the `focus()` handle and behavior-focused RTL tests.

## 2026-12-10 — Choosing Combobox Empty placement

- **Did:** Selected `Combobox.Empty` as a child of `Combobox.List`; implementation is paused pending an accessibility-semantics check.
- **Options considered:** Place Empty as a sibling of List or inside List; weighed listbox semantics, assistive-technology announcements, and composition convenience. Read `docs/advanced-hooks.md` → Accessible widgets → Combobox and WAI-ARIA Combobox.
- **Decision & justification:** Place Empty inside List because it keeps dropdown composition together without making the message a selectable option.
- **Concepts explained:** A listbox's accessible children are expected to be options or option groups; an empty-state message needs semantics that do not misrepresent it as an option.
- **TODO:** Resolve how the chosen nesting can preserve listbox semantics before implementation.

## 2026-12-10 — Revising Combobox Empty placement

- **Did:** Reconsidered the Empty structure after checking the listbox child-role constraint.
- **Options considered:** Keep Empty nested with an internal wrapper separating the status from the actual listbox, place Empty beside List, or defer to reread the ARIA pattern; weighed semantic clarity, composition, and markup complexity. Read WAI-ARIA Combobox.
- **Decision & justification:** Place Empty beside List inside Root because this keeps the listbox free of non-option children without adding an internal wrapper.
- **Concepts explained:** The status message should not be exposed as a selectable option or as an unsupported child of the listbox.
- **TODO:** Implement List, Option, and sibling Empty parts with the selected semantics.

## 2026-12-10 — Implementing Combobox list parts

- **Did:** Added and exported List, Option, and Empty. Options register searchable text, filter visibility, expose selected/disabled ARIA state, and support pointer selection; Empty is an announced status beside the listbox. Added RTL coverage for filtering, keyboard selection, and the empty state.
- **Options considered:** Follow the logged compound API and Root context contract; keep only options inside the listbox, use primitive children as the text fallback, and place Empty beside List. Read `docs/advanced-hooks.md` → Composition patterns / Accessible widgets → Combobox and WAI-ARIA Combobox.
- **Decision & justification:** Complete these parts first because they provide the rendered option cycle needed for broader behavior tests.
- **Concepts explained:** `aria-activedescendant` keeps DOM focus on the input while naming the active option; a status message is separate from listbox options. Registration callbacks stay stable so option effects do not repeatedly unregister and register on every render.
- **TODO:** Implement the `focus()` imperative handle and expand RTL coverage for its ref behavior and remaining keyboard/controlled cases.

## 2026-12-10 — Exposing Combobox focus handle

- **Did:** Wired the React 19 `ref` prop on Root to a narrow `ComboboxHandle` exposing `focus()`, and added an RTL test that checks the input receives focus while the popup stays closed.
- **Options considered:** Follow the earlier choice to expose only `focus()` rather than add reset/state actions; use RTL on the public ref and visible focus result. Read `docs/advanced-hooks.md` → Refs and the DOM and `docs/README.md` → Unit testing strategy.
- **Decision & justification:** Expose `focus()` only because programmatic focus is the genuine imperative DOM action, while reset, filtering, and opening can remain declarative.
- **Concepts explained:** `useImperativeHandle` lets Root expose a small stable action without exposing the input DOM node; focus does not itself open the list. Student explained that this keeps the imperative contract narrow and avoids coupling focus to popup state.
- **TODO:** Add RTL coverage for controlled rerenders and remaining keyboard boundary/Escape behavior.

## 2026-12-10 — Expanding Combobox RTL coverage

- **Did:** Added public-behavior RTL tests for controlled selection/rerendering, Escape dismissal with input focus retained, disabled-option skipping, ArrowUp/ArrowDown boundary clamping, and Home/End navigation.
- **Options considered:** Exercise behavior with `userEvent` and observable ARIA/state updates instead of testing internal option-registry details, following the previously selected RTL strategy.
- **Decision & justification:** Test public keyboard, role, ARIA, focus, and controlled-update behavior because those reflect user-visible guarantees without coupling tests to internal context.
- **Concepts explained:** Controlled selection changes only after the parent supplies the new value; `aria-activedescendant` tracks navigation while focus remains on the input; Escape closes the popup without moving focus.
- **TODO:** The selected Combobox RTL cases are covered; E2E scope remains a separate, unresolved decision.

## 2026-12-10 — Choosing Combobox E2E scope

- **Did:** Selected the current home page as the user-facing Combobox entry point and one keyboard-first browser journey for navigation and selection; no E2E spec has been authored.
- **Options considered:** Add a Combobox section to the current page or use a dedicated route/defer; cover one navigation-and-selection journey or several focused journeys for Escape, filtering/Empty, and boundaries. Weighed user-facing access, route complexity, role-based keyboard interaction, real-browser value, and overlap with RTL. Read `docs/TASK.md` → Showcase / E2E and `docs/README.md` → Playwright.
- **Decision & justification:** Add the section to the current page and test one keyboard-first navigation-and-selection journey because it gives direct user access without extra routing and checks real browser behavior without duplicating RTL edge cases.
- **Concepts explained:** A browser-level test should exercise the public UI with accessible locators; component logic and edge cases remain suited to RTL.
- **TODO:** Student authors the Combobox showcase section and the selected Playwright journey; review and debug them together afterward.

## 2026-12-10 — Choosing visible Combobox selection feedback

- **Did:** Chose to keep the input as a search query and display the selected option in a separate showcase summary; implementation has not started.
- **Options considered:** Show the selected label in the search input or keep query and selection separate with a summary; weighed continued searching, visible confirmation, and who needs access to selected state. Read `docs/advanced-hooks.md` → Composition patterns / Accessible widgets → Combobox.
- **Decision & justification:** Keep query independent and use a summary because the search text should not be overwritten by the selected label; the response described exposing the selection through `value`/callback, but ownership mode needs clarification.
- **Concepts explained:** A controlled value has its source of truth in the parent; an uncontrolled value is held by the component.
- **TODO:** Choose ownership for the showcase's Combobox instance before adding the summary or E2E journey.

## 2026-12-10 — Choosing controlled Combobox showcase state

- **Did:** Selected controlled ownership for the showcase value; implementation has not started.
- **Options considered:** Let App own `value` and pass `onValueChange`, or let Combobox own selection and mirror callback notifications into a separate summary state. Weighed a single source of truth against duplicated state. Read `docs/advanced-hooks.md` → Composition patterns → Sharing State Between Components.
- **Decision & justification:** Use controlled mode because App remains the single source of truth for the selected value and can provide the same value to both Combobox and summary without duplicate state drifting.
- **Concepts explained:** In controlled mode the parent supplies the current value; the component requests changes through its callback.
- **TODO:** Student authors the controlled showcase section and the selected keyboard-first Playwright spec; review and debug them together afterward.

## 2026-12-13 — Choosing deferred filtering

- **Did:** Selected the concurrent-hook strategy for filtering before implementation.
- **Options considered:** `useDeferredValue` and `useTransition`; weighed who owns the input update, which UI should stay immediate, pending-state handling, and the relevant `docs/advanced-hooks.md` → Concurrent features reading.
- **Decision & justification:** Student chose `useDeferredValue` — "значение запроса уже готово на входе и важнее декларативно отложить пересчёт тяжёлого списка без обёртывания сеттера, берём useDeferredValue".
- **Concepts explained:** `useDeferredValue` is useful when query state already exists and an expensive derived view can use a lower-priority value while the input stays immediate.
- **TODO:** Apply the deferred query to Combobox filtering and add a public behavior test for immediate input plus responsive filtering.

## 2026-12-13 — Choosing showcase composition

- **Did:** Selected how Accordion, Combobox, the responsive filtered list, and custom hooks will be presented; implementation has not started.
- **Options considered:** Separate demonstrations (Accordion overview, standalone Combobox, and a separately stateful filtered list) or one search flow connecting Combobox input to a filtered list; for `useMediaQuery`, show breakpoint status or adapt the list. Weighed clarity, query-state ownership, distinct component behavior, and meaningful hook usage. Read `docs/TASK.md` → Features 4–7 and `docs/advanced-hooks.md` → Concurrent features / Composition patterns.
- **Decision & justification:** "Раздельные демонстрации сохраняют чёткое владение состоянием запроса внутри фильтруемого списка с useDeferredValue, не смешивая его с controlled-выбором Combobox и пояснениями в Accordion, а адаптация представления списка через useMediaQuery делает поведение хука наглядным и практически осмысленным в реальном интерфейсе."
- **Concepts explained:** Keep the list's query state separate from the Combobox's controlled selected value; use `useMediaQuery` to change list presentation.
- **TODO:** Student sketches the list content and responsive presentation before implementing the showcase in small slices; review each slice together.

## 2026-12-13 — Choosing filtered-list content and layout

- **Did:** Defined the filtered-list content and its responsive presentation; implementation has not started.
- **Options considered:** List component/hook demonstrations or practical UI scenarios; match query against searchable item fields. For responsive behavior, change the column count or adjust row density/detail. Weighed readability on narrow screens and preserving useful information while filtering. Read `docs/TASK.md` → Features 5 and 7 and `docs/advanced-hooks.md` → Concurrent features.
- **Decision & justification:** Use practical UI scenarios with searchable titles, categories, and descriptions, and change the layout from multiple columns to one compact column on narrow screens, because "на узком экране переход в одну колонку сразу избавляет карточки от тесных столбцов и лишних переносов, сохраняя читаемость при фильтрации".
- **Concepts explained:** Query matching across item fields makes the list searchable by more than just its heading; `useMediaQuery` can adapt presentation without coupling it to the Combobox selection.
- **TODO:** Implement in small slices; the first slice is the page overview and Accordion section.

## 2026-12-13 — Planning showcase state and list scale

- **Did:** Defined the showcase section/state boundaries and selected an expanded scenario catalog; implementation has not started.
- **Options considered:** Keep a curated list of 8–12 records or use a deterministic expanded catalog of meaningful scenario combinations; weighed maintainability against demonstrating deferred filtering at realistic scale. Read `docs/advanced-hooks.md` → Concurrent features.
- **Decision & justification:** Keep Accordion expansion in Accordion; keep Combobox selected value in App and its query internal; let the filtered-list component own its query, deferred value, and responsive presentation. Use a catalog with hundreds of meaningful scenario combinations because "Расширенный каталог на сотни записей создаёт достаточную вычислительную нагрузку при фильтрации и рендере, чтобы `useDeferredValue` реально разгружал ввод: строка поиска и фокус обновляются мгновенно, а пересчёт и перерисовка большого списка откладываются и становятся заметными в работе, тогда как на десятке элементов всё и так отрабатывает мгновенно."
- **Concepts explained:** Separate state ownership prevents the list filter from being coupled to Combobox selection; keep the controlled selected value distinct from Combobox's internal query.
- **TODO:** Implement the page overview and Accordion section first; Proceed to Combobox and the filtered-list component.

## 2026-12-13 — Choosing Accordion showcase content

- **Did:** Selected the Accordion section's showcase scenario; implementation has not started.
- **Options considered:** Use an overview of kit sections, explanations of component patterns, or another scenario; weighed clarity of the page overview, how well multiple-open behavior supports the content, and what visitors should learn. Read `docs/TASK.md` → Features 2 and 7 and `docs/advanced-hooks.md` → Composition patterns / Accessible widgets.
- **Decision & justification:** Use explanations of patterns because "посетитель сразу видит, как в проекте устроены композиция и доступность виджетов, а возможность держать открытыми сразу несколько пунктов позволяет свободно сравнивать разные паттерны рядом друг с другом (в отличие от сухого оглавления в первом варианте)".
- **Concepts explained:** Multiple expansion supports comparing open explanations side by side.
- **TODO:** Implement the page overview and Accordion showcase; then proceed to the Combobox and filtered-list slices.

## 2026-12-13 — Choosing Accordion explanation topics

- **Did:** Defined the English page heading and intro, and selected three Accordion explanation topics; implementation has not started.
- **Options considered:** Explain composition, controlled/uncontrolled state, and concurrent filtering/adaptive layout, or explain composition, ARIA/keyboard navigation, and single-source-of-truth state ownership; weighed shared architectural foundations against leaving live hook behavior for the list section.
- **Decision & justification:** Use composition, ARIA/keyboard navigation, and single-source-of-truth because "Эти три темы задают общую архитектурную базу для составных виджетов проекта (`Modal`, `Accordion`, `Combobox`), тогда как concurrent-фильтрацию и адаптивность логичнее показать прямо в секции списка рядом с живым поведением хуков."
- **Concepts explained:** Keep conceptual explanations in Accordion and demonstrate concurrent filtering/adaptive layout alongside the interactive list.
- **TODO:** Implement the page overview and Accordion showcase.

## 2026-12-13 — Choosing Accordion's initial state

- **Did:** Selected the initial expansion state for the Accordion showcase; implementation has not started.
- **Options considered:** Start with all items closed, the first item open, or all three open; weighed immediate context, text density, and discovery of the multiple-open behavior. Read `docs/advanced-hooks.md` → Accessible widgets.
- **Decision & justification:** Open only the first item because "Открытый первый пункт сразу даёт быстрый обзор формата и содержания без перегрузки экрана текстом, а закрытые соседние пункты приглашают раскрыть их и сравнить все три паттерна рядом в режиме множественного раскрытия."
- **Concepts explained:** `defaultValue` seeds the initial open item while the Accordion continues to own its uncontrolled expansion state.
- **TODO:** Implement and test the page overview and Accordion showcase; then proceed to the Combobox and filtered-list slices.

## 2026-12-13 — Implementing page overview and Accordion

- **Did:** Replaced the starter text with the chosen English page overview; added the three-topic Accordion section, initially opening the first topic, and retained the existing Modal showcase. Added RTL coverage for the overview, initial expansion, and opening a second topic without closing the first.
- **Options considered:** Followed the selected overview content, pattern topics, and initial Accordion state; kept the existing Modal demonstration unchanged.
- **Decision & justification:** Apply the student's logged choices for overview content, Accordion topic selection, and multiple-open comparison.
- **Concepts explained:** The Accordion's uncontrolled `defaultValue` sets its initial state; its shared context then allows multiple independent items to remain open. Student explained that clicking another item adds its key to the open-key array instead of replacing the initial key.
- **TODO:** Proceed to the Combobox and filtered-list component as the next separate slice.

## 2026-12-13 — Choosing Combobox option domain

- **Did:** Selected the Combobox showcase's option domain; implementation has not started.
- **Options considered:** Demonstrate a color palette, component-review statuses, or Accordion pattern names; weighed label clarity, keyboard filtering/navigation, and whether the demo stands apart from Accordion. Read `docs/advanced-hooks.md` → Accessible widgets → Combobox.
- **Decision & justification:** Use a color palette because "Короткие узнаваемые названия цветов легко фильтруются с клавиатуры по первым буквам и позволяют навигировать стрелками, а выбранное controlled-значение сразу наглядно применяется родителем в визуальном превью и статусе рядом с `Combobox`."
- **Concepts explained:** A controlled selected value can drive both the Combobox selection and a separate parent-rendered preview.
- **TODO:** Choose the initial selected color, then implement the controlled Combobox showcase.

## 2026-12-13 — Choosing Combobox initial selection

- **Did:** Chose to render the controlled Combobox with a color already selected on first load; implementation has not started.
- **Options considered:** Start with no selected color and a neutral preview, or preselect a color; weighed visibility of the empty state against an immediate demonstration of parent-controlled selection.
- **Decision & justification:** Preselect a color because "Предвыбранный цвет избавляет стартовый экран от обезличенного empty state и с первой секунды наглядно показывает связь между controlled-значением в `App` и живым цветовым preview."
- **Concepts explained:** The parent can supply an initial controlled value and update it from `onValueChange`.
- **TODO:** Implement the controlled Combobox showcase using the selected initial color.

## 2026-12-13 — Choosing Combobox initial color

- **Did:** Selected Ocean Blue as the initial palette value; implementation has not started.
- **Options considered:** Ocean Blue, Coral, Forest Green, or Golden Amber; weighed the swatch's visibility and the searchability of its label.
- **Decision & justification:** Start with Ocean Blue because "он даёт выразительный, хорошо заметный контрастный swatch в preview (и органично смотрится как основной UI-акцент), а двусловная метка позволяет наглядно проверять клавиатурный поиск как по первому слову (oc), так и по второму (bl)."
- **Concepts explained:** Searching a multiword option label demonstrates substring filtering independently of the selected value.
- **TODO:** Implement and test the controlled Combobox showcase; then implement the standalone filtered-list component.

## 2026-12-13 — Implementing the Combobox showcase

- **Did:** Added an English color Combobox showcase with parent-controlled selection, an Ocean Blue initial value, keyboard-searchable color options, and a live swatch/selection output. Added an App test that filters to Coral, selects it with the keyboard, and verifies the parent preview updates while the query remains visible.
- **Options considered:** Followed the selected controlled-value model, color-palette domain, and Ocean Blue initial selection; kept query state inside the Combobox.
- **Decision & justification:** Apply the student's logged choices for separate query/selection ownership and parent-driven preview.
- **Concepts explained:** The Combobox query is separate from the selected value; `onValueChange` updates the parent's controlled value, which drives the output preview. Student explained that local query state stays inside Combobox, while the parent-owned selection is passed to both widget and preview through `value`, then `onValueChange` updates App and the next render updates both.
- **TODO:** Implement the standalone filtered-list component with deferred filtering and responsive layout.

## 2026-12-13 — Choosing filtered-list catalog model

- **Did:** Selected the model for constructing the expanded scenario catalog; implementation has not started.
- **Options considered:** Build combinations from widget/keyboard/ARIA dimensions, build combinations from UI scenario/state/user-task dimensions, or choose other dimensions; weighed whether titles, categories, and descriptions remain distinct and meaningful rather than repetitive. Read `docs/TASK.md` → Feature 5 and `docs/advanced-hooks.md` → Concurrent features.
- **Decision & justification:** Use UI scenario × state × user task because "поиск идёт сразу по трём полям (title, category, description), связка сценарий + состояние + задача наполняет каждое из этих полей разным словарём: имя паттерна задаёт title, домен/группа — category, а состояние и пользовательская задача — осмысленный description без копипаста случайных строк."
- **Concepts explained:** Separate searchable fields can use scenario, state, and task vocabulary to create varied text for the same catalog record.
- **TODO:** Choose catalog expansion, pending feedback, and responsive breakpoint details before implementation.

## 2026-12-13 — Choosing filtered-list catalog and feedback details

- **Did:** Defined the catalog dimensions, expansion strategy, pending feedback, and responsive breakpoint for the standalone filtered list; implementation has not started.
- **Options considered:** Full Cartesian expansion or curated valid combinations; pending `aria-busy` plus polite status or final-only feedback; 40rem, 48rem, or 56rem for the responsive breakpoint. Read `docs/TASK.md` → Feature 5 and `docs/advanced-hooks.md` → Concurrent features / `useMediaQuery`.
- **Decision & justification:** Use curated valid combinations of UI scenarios, states, and user tasks because "даёт сотни реалистичных карточек без бессмысленных пар и наполняет `title`, `category` и `description` живым, не повторяющимся текстом для поиска." Use `aria-busy` plus polite "Updating results" feedback because "при отложенной фильтрации через `useDeferredValue` явно показывает момент пересчёта списка и не теряет финальный результат или сообщение об отсутствии совпадений." Use 48rem because "задаёт чёткий порог перехода между одноколоночным видом на узком экране и многоколоночной сеткой при проверке `useMediaQuery`."
- **Concepts explained:** Curated dimensions keep generated records meaningful; `useDeferredValue` can keep the query immediate while a pending status describes deferred filtering; `useMediaQuery` can switch presentation at the chosen breakpoint.
- **TODO:** Implement the standalone filtered list and focused behavior tests.

## 2026-12-13 — Implementing the filtered list

- **Did:** Added a standalone `FilteredList` component with an immediate query, deferred filtering through `useDeferredValue`, polite pending/final status feedback, `aria-busy`, and a 48rem responsive grid through `useMediaQuery`. Added a 224-record curated scenario catalog, focused component tests, and App coverage for the standalone section.
- **Options considered:** Followed the selected curated scenario/state/task catalog, pending status feedback, and 48rem breakpoint; kept query/deferred state inside the list component.
- **Decision & justification:** Apply the student's logged catalog, feedback, and responsive-layout choices.
- **Concepts explained:** `useDeferredValue` keeps the input query immediate while the derived list catches up; `useMediaQuery` changes the grid presentation without coupling it to Combobox selection. Student explained that the input reads fresh `query`, while `deferredQuery` lags during expensive rendering; `aria-busy` and the polite status communicate that lag.
- **TODO:** Verify the full showcase behavior in the browser if E2E scope is requested; otherwise continue with the next separate task slice.

## 2026-12-13 — Choosing Accordion E2E scope

- **Did:** Selected and added one connected keyboard-first browser journey for Accordion switching, plus the selected Combobox journey. Added separate `e2e/accordion.spec.ts` and `e2e/combobox.spec.ts` files and updated the stale smoke heading locator. Validation: `pnpm e2e` passed all 7 tests, `pnpm format` passed, and `pnpm lint` exited successfully with one existing max-lines warning in `ComboboxRoot`.
- **Options considered:** One connected journey or several focused keyboard tests; weighed realistic flow continuity against failure localization and duplicated setup. Read `docs/TASK.md` → Feature 9 and `docs/README.md` → Playwright.
- **Decision & justification:** Один связный keyboard-first сценарий сразу проверяет реалистичный путь «переход стрелками → активация Enter/Space → раскрытие панели» без лишнего дублирования шагов в нескольких тестах.
- **Concepts explained:** A browser test should verify the public keyboard path and visible panel state through accessible roles, while RTL remains responsible for detailed component edge cases.
- **TODO:** None for this browser-scenario slice.

## 2026-12-13 — Choosing the showcase visual direction

- **Did:** Chose the visual direction for the showcase redesign; implementation has not started.
- **Options considered:** Clean modern, warm editorial, or bold creative; weighed readability, focus on component behavior, mobile adaptability, and visual density. Read `docs/TASK.md` → Feature 7 (Showcase page).
- **Decision & justification:** Clean modern, because "светлый фон и ровные карточки обеспечивают максимальную читаемость, не отвлекают от поведения самих компонентов и органично сочетаются с адаптивной сеткой и синим акцентом палитры".
- **Concepts explained:** A visual direction should establish the global palette, typography, spacing, card treatment, and responsive hierarchy before component-specific styling is added.
- **TODO:** Decide the global CSS scope and layout details before implementing the showcase styling.

## 2026-12-13 — Choosing the showcase layout and CSS organization

- **Did:** Chose the stacked showcase layout and a hybrid CSS organization; implementation has not started.
- **Options considered:** Stacked, dashboard, or editorial layout; global, component-local, or hybrid CSS scope. Weighed hierarchy, maintainability, duplication, and mobile behavior. Read `docs/TASK.md` → Feature 7 (Showcase page).
- **Decision & justification:** Stacked layout with hybrid CSS, because "глобальные токены убирают дублирование цветов, отступов и типографики, а локальные стили держат разметку каждого виджета изолированной и простой в поддержке."
- **Concepts explained:** Global tokens can define the shared visual language, while component-local CSS can own widget-specific structure and states.
- **TODO:** Implement the shared visual tokens and stacked showcase styling, then add focused component-local styles.

## 2026-12-13 — Styling the showcase

- **Did:** Added a clean modern visual system with shared tokens, a stacked hero-and-section layout, responsive spacing, focus states, and component-local styling for Accordion, Combobox, FilteredList, and Modal. Replaced the FilteredList inline grid styles with CSS-driven layout and added semantic class hooks for the showcase.
- **Options considered:** Applied the student's clean-modern direction, stacked layout, and hybrid CSS scope; kept component behavior and ARIA wiring unchanged.
- **Decision & justification:** Apply the student's logged visual direction, layout, and CSS organization choices.
- **Concepts explained:** Global CSS tokens establish the shared palette and spacing, while component-local styles own widget states such as expanded Accordion items, active Combobox options, responsive list layout, and Modal surface treatment.
- **TODO:** Full `pnpm test` still has one existing Modal outside-pointer focus-timing failure; the modal behavior source was unchanged. Build, formatting, lint, App tests, and all 7 Playwright tests pass.

## 2026-12-13 — Fixing outside-pointer focus timing in the Modal test

- **Did:** Updated the outside-pointer Modal test to await asynchronous focus restoration with `waitFor`.
- **Options considered:** `waitFor` versus fake timers; weighed whether the test should reflect real asynchronous DOM focus restoration and avoid complicating `userEvent`. Read `docs/README.md` → Unit testing strategy.
- **Decision & justification:** Use `waitFor`, because "Жду реальное асинхронное возвращение фокуса в DOM без вмешательства в таймеры и усложнения `userEvent`."
- **Concepts explained:** Modal focus restoration is scheduled asynchronously, so a synchronous focus assertion can race the deferred `setTimeout` cleanup.
- **TODO:** None — targeted Modal test passed; formatting passed; lint passed with the existing `ComboboxRoot` max-lines warning.

## 2026-12-13 — Blocking background scroll in the Modal

- **Did:** Chose the Modal background-scroll strategy; implementation followed in the final focused fix.
- **Options considered:** `overflow: hidden` on `body` with restoration of the previous value, or `position: fixed` on `body` with saved `scrollY`; weighed scroll-position preservation, layout shift, and cleanup. Read `docs/TASK.md` → Feature 3 and `docs/portals.md` → modal lifecycle/accessibility.
- **Decision & justification:** `overflow: hidden`, because "Сохраняет позицию прокрутки, не ломает поток макета и чисто откатывает предыдущее значение `overflow` при закрытии."
- **Concepts explained:** A modal portal is mounted outside the React parent, but page scroll locking still belongs to the document lifecycle and must restore the original body style during cleanup.
- **TODO:** Implemented and validated the scroll-lock effect in the Modal content lifecycle.

## 2026-12-13 — Aligning the checkbox and text

- **Did:** Chose the checkbox label layout; implementation followed in the final focused fix.
- **Options considered:** A single `flex` row with `align-items: center`, or a two-column `grid`; weighed one-line alignment, readability, and CSS complexity.
- **Decision & justification:** `flex row`, because "Простой и читаемый однострочный flex-ряд ровно выравнивает чекбокс с текстом без лишней сложности grid-колонок."
- **Concepts explained:** A flex row lets the checkbox and its text share a single baseline-aligned line while preserving the label's accessible click target.
- **TODO:** Implemented and verified the focused label layout in the Modal checkbox.

## 2026-12-13 — Centering the Accordion indicator glyph

- **Did:** Chose the Accordion indicator implementation; implementation followed in the final focused fix.
- **Options considered:** Typographic centering for the existing `+` pseudo-element, or explicit two-bar CSS geometry; weighed exact centering, maintainability, and preserving the current expansion behavior.
- **Decision & justification:** Text glyph, because "Точно центрирует знак внутри круга через типографику и выравнивание без лишней разметки и с сохранением текущей логики раскрытия."
- **Concepts explained:** The existing `+` is a pseudo-element whose visual box can be centered with a fixed line box and explicit transform origin, rather than introducing extra DOM.
- **TODO:** Implemented and verified the indicator centering in collapsed and expanded states.

## 2026-12-13 — Applying Modal and showcase fixes

- **Did:** Added Modal body scroll locking with previous-overflow restoration, made the checkbox label a single flex row, centered the Accordion plus/X glyph, and added a focused scroll-lock test.
- **Options considered:** Applied the student's logged `overflow hidden`, `flex row`, and text-glyph choices.
- **Decision & justification:** Applied the logged choices directly, because "Нужны именно блокировка прокрутки, однострочная галочка и точное центрирование знака в круге."
- **Concepts explained:** The Modal cleanup restores document state; CSS flex alignment keeps the label on one line; a fixed line box and explicit flex centering improve pseudo-element glyph placement.
- **TODO:** None — full unit tests, formatting, lint, and production build passed. Lint retains one pre-existing `ComboboxRoot` max-lines warning.

## 2026-12-13 — Correcting the expanded Accordion glyph position

- **Did:** Adjusted the expanded Accordion pseudo-element so the rotated `+` remains visually centered inside the circle.
- **Options considered:** Kept the existing text-glyph approach and added a small top inset only to the expanded state; avoided changing the circle geometry or introducing extra DOM.
- **Decision & justification:** Apply the small expanded-state inset because "крестик в раскрытом состоянии визуально выше центра, а круг и логика раскрытия должны остаться без изменений."
- **Concepts explained:** Padding changes the flex content box without changing the pseudo-element's fixed dimensions, allowing the glyph to shift while the circle stays in place.
- **TODO:** Verify the corrected visual position in the browser and rerun formatting and targeted tests.

## 2026-12-13 — Fine-tuning Accordion glyph offsets

- **Did:** Shifted the collapsed plus upward and the expanded cross upward/right inside its circle.
- **Options considered:** Kept the existing pseudo-element and changed its flex content-box padding; avoided translating the circle itself or adding extra markup.
- **Decision & justification:** Use padding offsets because "крестик нужно поднять и сдвинуть вправо, а плюс — поднять, не смещая сам круг."
- **Concepts explained:** Bottom padding moves flex-centered content upward, and left padding moves it right while preserving the fixed circle dimensions.
- **TODO:** Verify the final glyph offsets in the browser and rerun targeted checks.

## 2026-12-13 — Wiring Combobox label and description IDs

- **Did:** Added `useId`-generated input, label, and description IDs to the Combobox showcase, connected the visible label and description through `aria-labelledby`/`aria-describedby`, and added a focused App test for the relationships.
- **Options considered:** Generate stable IDs with `useId` and connect the input through `aria-labelledby`/`aria-describedby`, or keep a single `aria-label` and an unlinked description; weighed duplicate-instance safety, hydration stability, and explicit accessible-name/description relationships. Read `docs/advanced-hooks.md` → Layout and identity (`useId`) and Accessible widgets → Combobox.
- **Decision & justification:** Use `useId` for explicit label and description linkage because "`useId` даёт уникальные и стабильные при гидратации `id` для явной связки элементов с их подписью и описанием (`aria-labelledby` / `aria-describedby` / `htmlFor`), чтобы доступность не ломалась при повторном рендере или нескольких экземплярах компонента на странице."
- **Concepts explained:** Generated IDs can connect a control to visible label and description elements without relying on static IDs or a single `aria-label`.
- **TODO:** None — the focused App test, formatting, lint, and targeted validation passed.

## 2026-12-13 — Splitting the ComboboxRoot context construction

- **Did:** Extracted a pure context-value builder and a focused input-ref/imperative-handle hook, removing the `ComboboxRoot` max-lines warning without changing behavior.
- **Options considered:** Extract a pure context-value builder, extract a custom hook for context construction, or extract a provider component/helper; weighed React-hook coupling, behavior preservation, readability, and testability. Read `docs/advanced-hooks.md` → Composition patterns.
- **Decision & justification:** Use a pure context-value builder because "Вариант A минимизирует связность с React-хуками, оставляет существующее поведение и контекст нетронутыми и легко покрывается unit-тестами благодаря детерминированному входу и выходу."
- **Concepts explained:** A pure builder can transform already-computed Root state and callbacks into the context value without introducing hook lifecycle or state ownership; a focused hook can own the input ref and imperative handle.
- **TODO:** None — focused Combobox tests, Oxlint, Oxfmt, and the production build pass.

## 2026-12-13 — Preparing Pages deployment

- **Did:** Confirmed that `main` already contains `.github/workflows/pages.yml`; no change to `main` is needed.
- **Options considered:** Keep the existing workflow on `main`, or edit/add another Pages workflow; weighed the current workflow's `workflow_run` trigger, successful-CI guard, `advanced-hooks_*` branch filter, and avoiding unnecessary branch changes.
- **Decision & justification:** Keep `main` untouched and deploy the working branch because "потому что нужно пушить эту ветку и деплоить ее".
- **Concepts explained:** A `workflow_run` workflow on the default branch can react to a completed CI run and use that run's head branch/SHA to build the matching module.
- **TODO:** Push `advanced-hooks-solution` and wait for the Pages deployment workflow to finish.

## 2026-12-13 — Fixing the Pages branch filter mismatch

- **Did:** Identified that CI succeeded for `advanced-hooks-solution`, but the Pages workflow did not create a run because `advanced-hooks_*` does not match the hyphenated branch name.
- **Options considered:** Rename the working branch to `advanced-hooks_solution`, broaden the workflow filter to `advanced-hooks-*`, or add the exact `advanced-hooks-solution` branch; weighed keeping `main` untouched and preserving the requested `advanced-hooks_*` pattern.
- **Decision & justification:** Rename the working branch to `advanced-hooks_solution` and push it because "чтобы не трогать main".
- **Concepts explained:** GitHub Actions glob filters are literal about separators: `advanced-hooks_*` requires an underscore after `advanced-hooks`, while `advanced-hooks-solution` has a hyphen.
- **TODO:** Rename and push the branch, then wait for successful CI and the Pages deployment workflow.

## 2026-12-13 — Deploying directly from CI

- **Did:** Added a deployment job to the branch CI workflow that waits for both check and E2E jobs, builds the `advanced-hooks` module with the Pages base path, uploads `dist`, and deploys it.
- **Options considered:** Keep the unreliable `workflow_run` trigger, add `workflow_dispatch` to the main Pages workflow, or deploy from a job in the branch CI workflow; weighed main-branch changes, trigger reliability, and direct success gating.
- **Decision & justification:** Deploy from the branch CI workflow because "Деплой идёт напрямую в CI самой ветки без правок `main` и без ненадежного триггера `workflow_run`."
- **Concepts explained:** A deployment job with `needs: [check, e2e]` runs only after every required CI job succeeds; job-level Pages permissions and `deploy-pages` provide the deployment identity and wait for the final status.
- **TODO:** Commit, push the branch, and wait for the CI deployment job to finish.

## 2026-12-13 — Translating the modal UI to English

- **Did:** Replaced the Russian modal showcase text with English UI text and updated the matching unit/E2E selectors.
- **Options considered:** Translate only the visible modal copy or translate every Russian string in the project; chose the complete visible UI translation because the request explicitly covers all text shown in the screenshots.
- **Decision & justification:** Translate all Russian modal UI text to English, as requested, while keeping the component behavior unchanged.
- **Concepts explained:** Accessible names are user-visible text, so changing labels requires updating tests that locate controls by role and name.
- **TODO:** None — targeted unit and E2E checks, lint, and formatting passed.

## 2026-12-13 — Separating showcase functions

- **Did:** Planned to move every showcase function out of `App.tsx`, with one function per file and `App.tsx` retaining only the `App` function.
- **Options considered:** Keep the showcase functions in `App.tsx`, or extract each function into a dedicated module; weighed readability, ownership boundaries, and the previously agreed one-file-one-function structure.
- **Decision & justification:** Use one file per function because "мы изначально обсудили разделение 1-файл-1-функция".
- **Concepts explained:** A page-level component can compose dedicated showcase modules while keeping application state and page structure in `App`.
- **TODO:** Extract the functions and constants, update imports, then run targeted tests, type-checking, lint, and formatting.

## 2026-12-13 — Implementing the showcase extraction

- **Did:** Moved `SessionInformation`, `SessionOptions`, `ModalShowcase`, `AccordionShowcase`, and `ComboboxShowcase` into dedicated `src/showcase` modules. `App.tsx` now contains only the `App` function and its imports.
- **Options considered:** Kept the previously selected one-file-one-function structure and colocated each showcase-specific constant/type with its consumer.
- **Decision & justification:** Use one file per function because "мы изначально обсудили разделение 1-файл-1-функция".
- **Concepts explained:** Dedicated showcase modules keep page composition in `App` while isolating each rendered section and its local data.
- **TODO:** None — targeted App tests, type-checking/build, lint, and formatting passed.
