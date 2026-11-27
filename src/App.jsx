import { useEffect, useState } from "react";
import ShridarshanSignIn from "./ShridarshanSignIn";
import ShridarshanCreateAccount from "./ShridarshanCreateAccount";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import AboutUs from "./pages/AboutUs";
import ProductCollection from "./pages/ProductCollection";
import JewelleryGuide from "./pages/JewelleryGuide";
import Services from "./pages/Services";
import ContactUs from "./pages/ContactUs";
import Gift from "./pages/Gift";
import Wishlist from "./pages/Wishlist";
import Bag from "./pages/Bag";
import { WishlistProvider } from "./components/WishlistContext";
import { BagProvider } from "./components/BagContext";

function screenFromHash() {
  if (window.location.hash === "#sign-in") return "signin";
  if (window.location.hash === "#create-account") return "signup";
  if (window.location.hash === "#product-detail") return "product";
  if (window.location.hash === "#about-us") return "about";
  if (window.location.hash === "#product-collection") return "collection";
  if (window.location.hash === "#jewellery-guide") return "jewelleryGuide";
  if (window.location.hash === "#our-services") return "services";
  if (window.location.hash === "#contact-us") return "contactUs";
  if (window.location.hash === "#gifting") return "gifting";
  if (window.location.hash === "#wishlist") return "wishlist";
  if (window.location.hash === "#bag") return "bag";
  return "home";
}

export default function App() {
  return <WishlistProvider><BagProvider><AppContent /></BagProvider></WishlistProvider>;
}

function AppContent() {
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
    const titles = { signin: "Sign in", signup: "Create account", product: "Product details", about: "About us", collection: "Product collection", jewelleryGuide: "Jewellery guide", services: "Our services", contactUs: "Contact us", gifting: "Gifting", wishlist: "Wishlist", bag: "Shopping bag" };
    document.title = screen === "home" ? "Shridarshan Jewellers" : `Shridarshan Jewellers | ${titles[screen]}`;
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
  if (screen === "product") {
    return <ProductDetail />;
  }
  if (screen === "about") {
    return <AboutUs />;
  }
  if (screen === "collection") {
    return <ProductCollection />;
  }
  if (screen === "jewelleryGuide") {
    return <JewelleryGuide />;
  }
  if (screen === "services") {
    return <Services />;
  }
  if (screen === "contactUs") {
    return <ContactUs />;
  }
  if (screen === "gifting") {
    return <Gift />;
  }
  if (screen === "wishlist") {
    return <Wishlist />;
  }
  if (screen === "bag") {
    return <Bag />;
  }
  return <MainLayout><Home /></MainLayout>;
}