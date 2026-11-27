import { useEffect, useState } from "react";
import ShridarshanSignIn from "./ShridarshanSignIn";
import ShridarshanCreateAccount from "./ShridarshanCreateAccount";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";

function screenFromHash() {
  if (window.location.hash === "#sign-in") return "signin";
  if (window.location.hash === "#create-account") return "signup";
  return "home";
}

export default function App() {
  const [screen, setScreen] = useState(screenFromHash);
  const [mobileNumber, setMobileNumber] = useState("");

  useEffect(() => {
    function syncScreen() {
      setScreen(screenFromHash());
    }
    window.addEventListener("hashchange", syncScreen);
    return () => window.removeEventListener("hashchange", syncScreen);
  }, []);

  useEffect(() => {
    document.title = screen === "home" ? "Shridarshan Jewellers" : `Shridarshan Jewellers | ${screen === "signin" ? "Sign in" : "Create account"}`;
  }, [screen]);

  function showScreen(nextScreen, mobile) {
    setMobileNumber(mobile);
    window.location.hash = nextScreen === "signin" ? "sign-in" : "create-account";
  }

  if (screen === "signin") {
    return <ShridarshanSignIn initialMobileNumber={mobileNumber} onCreateAccount={(mobile) => showScreen("signup", mobile)} />;
  }
  if (screen === "signup") {
    return <ShridarshanCreateAccount initialMobileNumber={mobileNumber} onSignIn={(mobile) => showScreen("signin", mobile)} />;
  }
  return <MainLayout><Home /></MainLayout>;
}