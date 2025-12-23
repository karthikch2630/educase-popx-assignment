import { useState } from "react";
import ScreenWrapper from "../layout/ScreenWrapper";
import Button from "../ui/Button";

export default function Login({ onSuccess }) {
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const eObj = {};

    if (!values.email) eObj.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(values.email))
      eObj.email = "Invalid email address";

    if (!values.password) eObj.password = "Password is required";
    else if (values.password.length < 6)
      eObj.password = "Minimum 6 characters";

    setErrors(eObj);

    if (Object.keys(eObj).length === 0) {
  onSuccess({
    name: "User",          // login usually doesn't know name
    email: values.email,   // ✅ PASS EMAIL
  });
}
  };

  return (
    <ScreenWrapper>
      <form
        onSubmit={handleSubmit}
        className="px-6 pt-12 space-y-4"
      >
        <h1 className="text-2xl font-semibold text-gray-900">
          Signin to your PopX account
        </h1>

        {/* Email */}
        <Field
          label="Email Address"
          required
          value={values.email}
          onChange={(e) =>
            setValues({ ...values, email: e.target.value })
          }
        />
        {errors.email && (
          <p className="text-red-500 text-xs">{errors.email}</p>
        )}

        {/* Password */}
        <Field
          label="Password"
          type="password"
          required
          value={values.password}
          onChange={(e) =>
            setValues({ ...values, password: e.target.value })
          }
        />
        {errors.password && (
          <p className="text-red-500 text-xs">{errors.password}</p>
        )}

        <Button type="submit">Login</Button>
      </form>
    </ScreenWrapper>
  );
}

/* ===========================
   Floating Label Input
=========================== */
function Field({
  label,
  required,
  type = "text",
  value,
  onChange,
}) {
  return (
    <div className="relative">
      <label
        className="
          absolute -top-2 left-3 bg-white px-1
          text-xs font-medium text-[#6C2BD9]
        "
      >
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder="Marry Doe"
        className="
          w-full rounded-md border border-gray-300
          px-3 py-3 text-sm
          focus:outline-none focus:border-[#6C2BD9]
        "
      />
    </div>
  );
}
