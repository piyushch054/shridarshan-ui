import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../home.css";

export default function MainLayout({ children }) {
  return (
    <div className="home-site">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
