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
