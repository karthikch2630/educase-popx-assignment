import { useState } from "react";
import ScreenWrapper from "../layout/ScreenWrapper";
import Button from "../ui/Button";

export default function Register({ onSuccess }) {
  const [v, setV] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleSubmit = (e) => {
  e.preventDefault();

 
  if (!v.name || !v.email) return;

  // passing User Data to Parent Component
  onSuccess({
    name: v.name,
    email: v.email,
  });
};

  return (
    <ScreenWrapper>
      <form
        onSubmit={handleSubmit}
        className="px-6 pt-6 pb-10 space-y-4"
      >
        {/* Heading */}
        <h1 className="text-2xl font-semibold text-gray-900">
          Create your 
          <br />
          PopX account
        </h1>

        {/* Input Field */}
        <Field
          label="Full Name"
          required
          value={v.name}
          onChange={(e) => setV({ ...v, name: e.target.value })}
        />

        <Field
          label="Phone number"
          required
          value={v.phone}
          onChange={(e) => setV({ ...v, phone: e.target.value })}
        />

        <Field
          label="Email address"
          required
          value={v.email}
          onChange={(e) => setV({ ...v, email: e.target.value })}
        />

        <Field
          label="Password"
          type="password"
          required
          value={v.password}
          onChange={(e) => setV({ ...v, password: e.target.value })}
        />

        <Field
          label="Company name"
          value={v.company}
          onChange={(e) => setV({ ...v, company: e.target.value })}
        />

        {/* Radio */}
        <div>
          <p className="text-xs font-medium text-[#6C2BD9] mb-2">
            Are you an Agency?*
          </p>
          <div className="flex items-center gap-6">
            {["Yes", "No"].map((opt) => (
              <label
                key={opt}
                className="flex items-center gap-2 text-sm text-gray-800"
              >
                <input
                  type="radio"
                  name="agency"
                  value={opt}
                  checked={v.agency === opt}
                  onChange={(e) =>
                    setV({ ...v, agency: e.target.value })
                  }
                  className="accent-[#6C2BD9]"
                />
                {opt}
              </label>
            ))}
          </div>
        </div>

        {/* Button */}
        <Button type="submit">Create Account</Button>
      </form>
    </ScreenWrapper>
  );
}

{/* Input Field Component */}
function Field({
  label,
  required,
  type = "text",
  value,
  onChange,
}) {
  return (
    <div className="relative">
      <label className="absolute -top-2 left-3 bg-white px-1 text-xs
        text-[#6C2BD9] font-medium">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder="Marry Doe"
        className="w-full rounded-md border border-gray-300
        px-3 py-3 text-sm focus:outline-none
        focus:border-[#6C2BD9]"
      />
    </div>
  );
}
