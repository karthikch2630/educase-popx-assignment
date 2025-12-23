import ScreenWrapper from "../layout/ScreenWrapper";
import Button from "../ui/Button";

export default function Welcome({ onLogin, onRegister }) {
  return (
    <ScreenWrapper>
      <div className="flex min-h-screen items-end px-6 pb-10">
        <div className="w-full">
          <h1 className="text-2xl font-semibold">Welcome to PopX</h1>
          <p className="text-sm text-gray-500 mt-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <div className="mt-6 space-y-3">
            <Button onClick={onRegister}>Create Account</Button>
            <Button variant="secondary" onClick={onLogin}>
              Already Registered? Login
            </Button>
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );
}
