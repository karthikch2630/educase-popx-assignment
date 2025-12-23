export default function Button({ children, variant = "primary", ...props }) {
  const styles = {
    primary: "bg-[#6C2BD9] text-white",
    secondary: "bg-[#E5D9FF] text-[#6C2BD9]",
    disabled: "bg-gray-300 text-white cursor-not-allowed",
  };

  return (
    <button
      className={`w-full py-3 rounded-lg font-medium ${styles[variant]}`}
      {...props}
    >
      {children}
    </button>
  );
}
