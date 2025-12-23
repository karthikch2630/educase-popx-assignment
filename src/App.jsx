import { useState } from "react";

import Welcome from "./components/pages/Welcome";
import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import Account from "./components/pages/Account";

export default function App() {
  const [screen, setScreen] = useState("welcome");

  // ✅ USER STATE (GLOBAL FOR APP)
  const [user, setUser] = useState({
    name: "",
    email: "",
  });

  return (
    <>
      {screen === "welcome" && (
        <Welcome
          onLogin={() => setScreen("login")}
          onRegister={() => setScreen("register")}
        />
      )}

      {screen === "login" && (
        <Login
          onSuccess={(data) => {
            setUser(data);
            setScreen("account");
          }}
        />
      )}

      {screen === "register" && (
        <Register
          onSuccess={(data) => {
            setUser(data);
            setScreen("account");
          }}
        />
      )}

      {screen === "account" && <Account user={user} />}
    </>
  );
}
