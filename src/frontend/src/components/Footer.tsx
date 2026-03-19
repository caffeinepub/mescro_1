import { Shield } from "lucide-react";
import type { Page } from "../App";

interface FooterProps {
  navigate: (p: Page) => void;
}

export default function Footer({ navigate }: FooterProps) {
  return (
    <footer className="bg-[#0B1220] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Logo */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-[#2F6FDF] rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold">MesCro</span>
            </div>
            <p className="text-sm text-[#6B7280]">
              India's smart credit platform for MSMEs.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-[#6B7280]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate("about")}
                  className="hover:text-white transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate("security")}
                  className="hover:text-white transition-colors"
                >
                  Security
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate("contact")}
                  className="hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">MSME Solutions</h4>
            <ul className="space-y-2 text-sm text-[#6B7280]">
              <li>
                <button
                  type="button"
                  className="hover:text-white transition-colors"
                >
                  Credit Score
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="hover:text-white transition-colors"
                >
                  Loan Marketplace
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="hover:text-white transition-colors"
                >
                  Financial Health
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Lender Partnerships</h4>
            <ul className="space-y-2 text-sm text-[#6B7280]">
              <li>
                <button
                  type="button"
                  className="hover:text-white transition-colors"
                >
                  Become a Partner
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="hover:text-white transition-colors"
                >
                  Analytics
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="hover:text-white transition-colors"
                >
                  Risk Insights
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-[#6B7280]">
              <li>
                <button
                  type="button"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="hover:text-white transition-colors"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="hover:text-white transition-colors"
                >
                  RBI Compliant
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-[#1e293b] text-center text-xs text-[#6B7280]">
          © 2026 MesCro Technologies Pvt. Ltd. All rights reserved. | Regulated
          by RBI guidelines.
        </div>
      </div>
    </footer>
  );
}
