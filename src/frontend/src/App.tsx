import { useState } from "react";
import { Toaster } from "./components/ui/sonner";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import LenderDashboard from "./pages/LenderDashboard";
import LoginPage from "./pages/LoginPage";
import MsmeDashboard from "./pages/MsmeDashboard";
import SecurityPage from "./pages/SecurityPage";

export type Page =
  | "home"
  | "login"
  | "dashboard"
  | "lender"
  | "about"
  | "security"
  | "contact";

export default function App() {
  const [page, setPage] = useState<Page>("home");

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] font-sans">
      {page === "home" && <HomePage navigate={navigate} />}
      {page === "login" && <LoginPage navigate={navigate} />}
      {page === "dashboard" && <MsmeDashboard navigate={navigate} />}
      {page === "lender" && <LenderDashboard navigate={navigate} />}
      {page === "about" && <AboutPage navigate={navigate} />}
      {page === "security" && <SecurityPage navigate={navigate} />}
      {page === "contact" && <ContactPage navigate={navigate} />}
      <Toaster />
    </div>
  );
}
