export function SessionOptions() {
  return (
    <fieldset>
      <legend>Parameters</legend>
      <label>
        Verification mode
        <select defaultValue="standard">
          <option value="standard">Standard</option>
          <option value="extended">Extended</option>
        </select>
      </label>
      <label className="modal__checkbox">
        <input type="checkbox" defaultChecked />
        Verify parameters before starting
      </label>
    </fieldset>
  );
}
