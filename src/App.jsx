import { useEffect, useState } from "react";
import ShridarshanSignIn from "./ShridarshanSignIn";
import ShridarshanCreateAccount from "./ShridarshanCreateAccount";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import HoverProduct from "./pages/HoverProduct";
import VideoDropzone from "./pages/VideoDropzone";
import GoldPlan from "./pages/GoldPlan";
import AboutUs from "./pages/AboutUs";
import ProductCollection from "./pages/ProductCollection";
import JewelleryGuide from "./pages/JewelleryGuide";
import Services from "./pages/Services";
import ContactUs from "./pages/ContactUs";
import Gift from "./pages/Gift";
import Wishlist from "./pages/Wishlist";
import Bag from "./pages/Bag";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import Profile from "./pages/Profile";
import { WishlistProvider } from "./components/WishlistContext";
import { BagProvider } from "./components/BagContext";

function screenFromHash() {
  if (window.location.hash === "#sign-in") return "signin";
  if (window.location.hash === "#create-account") return "signup";
  if (window.location.hash === "#product-detail") return "product";
  if (window.location.hash === "#hover-product") return "hoverProduct";
  if (window.location.hash === "#video-dropzone") return "videoDropzone";
  if (window.location.hash === "#gold-plan") return "goldPlan";
  if (window.location.hash === "#about-us") return "about";
  if (window.location.hash === "#product-collection") return "collection";
  if (window.location.hash === "#jewellery-guide") return "jewelleryGuide";
  if (window.location.hash === "#our-services") return "services";
  if (window.location.hash === "#contact-us") return "contactUs";
  if (window.location.hash === "#gifting") return "gifting";
  if (window.location.hash === "#wishlist") return "wishlist";
  if (window.location.hash === "#bag") return "bag";
  if (window.location.hash === "#checkout") return "checkout";
  if (window.location.hash === "#order-confirmation") return "orderConfirmation";
  if (window.location.hash === "#profile" || window.location.hash === "#my-orders" || window.location.hash === "#manage-address" || window.location.hash === "#logout") return "profile";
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
    const titles = { signin: "Sign in", signup: "Create account", product: "Product details", hoverProduct: "Product quick view", videoDropzone: "Video upload preview", goldPlan: "Gold plan preview", about: "About us", collection: "Product collection", jewelleryGuide: "Jewellery guide", services: "Our services", contactUs: "Contact us", gifting: "Gifting", wishlist: "Wishlist", bag: "Shopping bag", checkout: "Checkout", orderConfirmation: "Order confirmation preview", profile: "My account" };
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
  if (screen === "hoverProduct") {
    return <HoverProduct />;
  }
  if (screen === "videoDropzone") {
    return <VideoDropzone />;
  }
  if (screen === "goldPlan") {
    return <GoldPlan />;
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
  if (screen === "checkout") {
    return <Checkout />;
  }
  if (screen === "orderConfirmation") {
    return <OrderConfirmation />;
  }
  if (screen === "profile") {
    return <Profile />;
  }
  return <MainLayout><Home /></MainLayout>;
}