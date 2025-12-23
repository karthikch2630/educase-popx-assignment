export default function Input({ label, type = "text", placeholder }) {
  return (
    <div>
      <label className="text-xs text-[#6C2BD9] font-medium">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
      />
    </div>
  );
}
