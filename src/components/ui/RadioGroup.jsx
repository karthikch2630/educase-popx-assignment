export default function RadioGroup() {
  return (
    <div>
      <label className="text-xs text-[#6C2BD9] font-medium">
        Are you an Agency?*
      </label>
      <div className="flex gap-6 mt-2 text-sm">
        <label className="flex items-center gap-2">
          <input type="radio" name="agency" defaultChecked /> Yes
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="agency" /> No
        </label>
      </div>
    </div>
  );
}
