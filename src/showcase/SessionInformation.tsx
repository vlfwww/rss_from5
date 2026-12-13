export function SessionInformation() {
  return (
    <>
      <p>
        Before starting the session, review the selected parameters and make sure they match the
        current task. These settings can be reviewed before confirmation.
      </p>
      <p>
        Standard mode is suitable for everyday work and preserves the familiar interaction order.
        For more complex tasks, you can choose extended verification mode.
      </p>
      <p>
        Parameter changes apply only within this demonstration. Closing the window returns you to
        the button that opened the dialog.
      </p>
      <p>
        If the content does not fit by height, the dialog limits its size and scrolls the internal
        area without moving actions beyond the viewport.
      </p>
      <p>
        Keyboard navigation stays inside the dialog. Use Tab and Shift+Tab to move between
        accessible elements, and Escape to close the window.
      </p>
      <p>
        Before confirming, check that the selected command matches the expected result. If the
        conditions have changed, return to the settings and choose an appropriate mode.
      </p>
      <p>
        For long sessions, save intermediate results and regularly check the work status. This helps
        you continue after an interruption without repeating completed steps.
      </p>
      <p>
        If a warning appears, read it fully and check the related parameters. Do not close the
        message until you know whether action is required.
      </p>
      <p>
        After completion, you can return to this page and open the dialog again. The demonstration
        shows how a portal keeps the component in the React tree even though the window is separate.
      </p>
      <p>
        The window limits its height relative to the current viewport. When the window is resized,
        the available space is recalculated and the content remains scrollable.
      </p>
      <p>
        Controls are intentionally placed after the long text. Use the keyboard to make sure the Tab
        cycle does not move to page elements behind the dialog.
      </p>
    </>
  );
}
