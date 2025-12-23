export default function ScreenWrapper({ children }) {
  return (
    <div className="min-h-screen bg-white flex justify-center overflow-hidden">
      <div className="w-full max-w-md animate-slideIn">
        {children}
      </div>
    </div>
  );
}
