import ScreenWrapper from "../layout/ScreenWrapper";

export default function Account({ user }) {
  return (
    <ScreenWrapper>
      <div className="px-6 pt-8">
        <h2 className="text-lg font-semibold">Account Settings</h2>

        <div className="flex gap-4 mt-6">
          <img
            src="https://i.pravatar.cc/100"
            className="w-14 h-14 rounded-full"
          />

          <div>
            <h3 className="font-medium">
              {user.name || "User"}
            </h3>
            <p className="text-sm text-gray-500">
              {user.email}
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm text-gray-500 leading-relaxed">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat.
        </p>
      </div>
    </ScreenWrapper>
  );
}
