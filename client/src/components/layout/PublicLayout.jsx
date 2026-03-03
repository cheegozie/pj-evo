import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppFloat from "../public/WhatsAppFloat";
import BackToTopButton from "../public/BackToTopButton";

const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
      <BackToTopButton />
      <WhatsAppFloat />
    </>
  );
};

export default PublicLayout;

