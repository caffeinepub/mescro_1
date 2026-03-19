import { Menu, Shield, X } from "lucide-react";
import { useState } from "react";
import type { Page } from "../App";

interface NavbarProps {
  navigate: (p: Page) => void;
  transparent?: boolean;
}

export default function Navbar({ navigate }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E5E7EB] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() => navigate("home")}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-[#2F6FDF] rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#0B1220]">MesCro</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              type="button"
              onClick={() => navigate("home")}
              className="text-sm text-[#374151] hover:text-[#2F6FDF] transition-colors"
            >
              Why MesCro
            </button>
            <button
              type="button"
              onClick={() => navigate("home")}
              className="text-sm text-[#374151] hover:text-[#2F6FDF] transition-colors"
            >
              Credit Score
            </button>
            <button
              type="button"
              onClick={() => navigate("home")}
              className="text-sm text-[#374151] hover:text-[#2F6FDF] transition-colors"
            >
              Loan Marketplace
            </button>
            <button
              type="button"
              onClick={() => navigate("about")}
              className="text-sm text-[#374151] hover:text-[#2F6FDF] transition-colors"
            >
              About
            </button>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("login")}
              className="text-sm text-[#374151] hover:text-[#2F6FDF] transition-colors"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => navigate("login")}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#27AE60] rounded-full hover:bg-[#219E55] transition-colors"
            >
              Get Started Free
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden text-[#374151]"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-[#E5E7EB] px-4 py-4 space-y-3">
          <button
            type="button"
            onClick={() => {
              navigate("home");
              setOpen(false);
            }}
            className="block w-full text-left text-sm text-[#374151] py-2"
          >
            Why MesCro
          </button>
          <button
            type="button"
            onClick={() => {
              navigate("about");
              setOpen(false);
            }}
            className="block w-full text-left text-sm text-[#374151] py-2"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => {
              navigate("security");
              setOpen(false);
            }}
            className="block w-full text-left text-sm text-[#374151] py-2"
          >
            Security
          </button>
          <button
            type="button"
            onClick={() => {
              navigate("contact");
              setOpen(false);
            }}
            className="block w-full text-left text-sm text-[#374151] py-2"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => {
              navigate("login");
              setOpen(false);
            }}
            className="block w-full text-center py-2 text-sm font-semibold text-white bg-[#27AE60] rounded-full"
          >
            Get Started Free
          </button>
        </div>
      )}
    </header>
  );
}
