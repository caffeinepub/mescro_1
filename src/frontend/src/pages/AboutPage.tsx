import { Award, CheckCircle, TrendingUp, Users } from "lucide-react";
import type { Page } from "../App";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

interface Props {
  navigate: (p: Page) => void;
}

export default function AboutPage({ navigate }: Props) {
  return (
    <div>
      <Navbar navigate={navigate} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-14">
          <h1 className="text-4xl font-bold text-[#0B1220] mb-4">
            About MesCro
          </h1>
          <p className="text-lg text-[#374151] max-w-2xl mx-auto">
            We are solving India's MSME credit gap by connecting businesses with
            the right lenders through technology and data.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-14">
          <div>
            <h2 className="text-2xl font-bold text-[#0B1220] mb-4">
              Our Mission
            </h2>
            <p className="text-[#374151] mb-4">
              India has over 63 million MSMEs, yet most face significant
              challenges in accessing formal credit. Traditional banking systems
              rely on collateral and outdated scoring models that fail to
              capture the true creditworthiness of small businesses.
            </p>
            <p className="text-[#374151]">
              MesCro bridges this gap using alternative data sources — GST
              filings, bank transaction analysis, and credit bureau integrations
              — to build a comprehensive business credit profile that opens
              doors to institutional lending.
            </p>
          </div>
          <div className="space-y-4">
            {[
              {
                icon: <TrendingUp className="w-5 h-5 text-[#2F6FDF]" />,
                title: "Data-Driven Credit Scoring",
                desc: "Our proprietary model analyzes 200+ data points to generate accurate MSME credit scores.",
              },
              {
                icon: <Users className="w-5 h-5 text-[#27AE60]" />,
                title: "Multi-Lender Marketplace",
                desc: "Access to 50+ banks and NBFCs in a single platform for competitive loan comparison.",
              },
              {
                icon: <Award className="w-5 h-5 text-[#2F6FDF]" />,
                title: "RBI Compliant",
                desc: "Operating within RBI regulatory frameworks for fintech lending platforms.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-[#F5F8FC] rounded-xl p-4"
              >
                <div className="flex-shrink-0">{item.icon}</div>
                <div>
                  <div className="text-sm font-semibold text-[#0B1220]">
                    {item.title}
                  </div>
                  <div className="text-sm text-[#6B7280]">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 bg-[#2F6FDF] rounded-2xl p-8 text-white text-center mb-14">
          {[
            { v: "10,000+", l: "MSMEs Served" },
            { v: "50+", l: "Lending Partners" },
            { v: "₹500Cr+", l: "Loans Facilitated" },
          ].map((s) => (
            <div key={s.l}>
              <div className="text-3xl font-bold">{s.v}</div>
              <div className="text-blue-200 text-sm mt-1">{s.l}</div>
            </div>
          ))}
        </div>

        {/* Team */}
        <h2 className="text-2xl font-bold text-[#0B1220] mb-6 text-center">
          Leadership Team
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Arjun Mehta", role: "CEO & Co-Founder", bg: "#2F6FDF" },
            { name: "Priya Nair", role: "CTO & Co-Founder", bg: "#27AE60" },
            { name: "Rohit Singh", role: "Chief Risk Officer", bg: "#8B5CF6" },
            {
              name: "Sunita Patel",
              role: "Head of Partnerships",
              bg: "#F59E0B",
            },
          ].map((m) => (
            <div
              key={m.name}
              className="text-center bg-white rounded-2xl p-6 border border-[#E5E7EB]"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3"
                style={{ background: m.bg }}
              >
                <span className="text-white text-lg font-bold">
                  {m.name[0]}
                </span>
              </div>
              <div className="text-sm font-semibold text-[#0B1220]">
                {m.name}
              </div>
              <div className="text-xs text-[#6B7280] mt-0.5">{m.role}</div>
            </div>
          ))}
        </div>
      </div>
      <Footer navigate={navigate} />
    </div>
  );
}
