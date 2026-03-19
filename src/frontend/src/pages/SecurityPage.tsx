import { CheckCircle, Database, Lock, Shield } from "lucide-react";
import type { Page } from "../App";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

interface Props {
  navigate: (p: Page) => void;
}

export default function SecurityPage({ navigate }: Props) {
  return (
    <div>
      <Navbar navigate={navigate} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-14">
          <div className="w-14 h-14 bg-[#2F6FDF] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-[#0B1220] mb-4">
            Security & Data Protection
          </h1>
          <p className="text-lg text-[#374151] max-w-2xl mx-auto">
            Your financial data is protected by bank-grade security
            infrastructure and strict regulatory compliance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: <Lock className="w-6 h-6" />,
              title: "256-bit Encryption",
              desc: "All data in transit and at rest is encrypted using AES-256 encryption standards.",
            },
            {
              icon: <Shield className="w-6 h-6" />,
              title: "RBI Compliant",
              desc: "Fully compliant with Reserve Bank of India's data localisation and fintech regulations.",
            },
            {
              icon: <Database className="w-6 h-6" />,
              title: "ISO 27001 Certified",
              desc: "Our information security management follows ISO/IEC 27001:2022 standards.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#E5E7EB]"
            >
              <div className="w-10 h-10 bg-[#EBF5FF] text-[#2F6FDF] rounded-xl flex items-center justify-center mb-3">
                {item.icon}
              </div>
              <h3 className="text-base font-semibold text-[#0B1220] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#6B7280]">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#F5F8FC] rounded-2xl p-8 mb-10">
          <h2 className="text-xl font-bold text-[#0B1220] mb-6">
            Data Sources & Integrations
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "GST Data",
                desc: "Secure read-only access to GST filing history via government-authorized APIs. No credentials stored.",
              },
              {
                title: "Bank Transaction Analysis",
                desc: "Bank statement analysis using AA (Account Aggregator) framework — the RBI-approved secure data sharing system.",
              },
              {
                title: "Credit Bureau Data",
                desc: "Integrated with CIBIL, Experian, and Equifax for comprehensive credit history analysis.",
              },
            ].map((s, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-4 border border-[#E5E7EB]"
              >
                <h4 className="text-sm font-semibold text-[#0B1220] mb-2">
                  {s.title}
                </h4>
                <p className="text-xs text-[#6B7280]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <h2 className="text-xl font-bold text-[#0B1220] mb-4">
          Our Security Commitments
        </h2>
        <ul className="space-y-3">
          {[
            "We never sell or share your financial data with third parties without explicit consent.",
            "All data access is logged and auditable by regulators.",
            "Multi-factor authentication is enforced for all platform access.",
            "Regular third-party security audits and penetration testing.",
            "Data stored exclusively on India-based servers per RBI localization norms.",
            "Instant data deletion on account closure upon user request.",
          ].map((c, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-[#374151]"
            >
              <CheckCircle className="w-4 h-4 text-[#27AE60] flex-shrink-0 mt-0.5" />
              {c}
            </li>
          ))}
        </ul>
      </div>
      <Footer navigate={navigate} />
    </div>
  );
}
