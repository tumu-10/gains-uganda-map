import { useState } from "react";
import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import USSDFloatingButton from "./map/USSDFloatingButton";
import USSDInfoModal from "./map/USSDInfoModal";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [showUSSDModal, setShowUSSDModal] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />

      {/* USSD Floating Button - Global */}
      <USSDFloatingButton onClick={() => setShowUSSDModal(true)} />

      {/* USSD Info Modal - Global */}
      <USSDInfoModal isOpen={showUSSDModal} onClose={() => setShowUSSDModal(false)} />
    </div>
  );
};

export default Layout;
