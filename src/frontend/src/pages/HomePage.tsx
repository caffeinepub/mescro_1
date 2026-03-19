import {
  ArrowRight,
  BarChart2,
  CheckCircle,
  Shield,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import type { Page } from "../App";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

interface Props {
  navigate: (p: Page) => void;
}

const loanOffers = [
  {
    lender: "State Bank of India",
    amount: "₹15,00,000",
    rate: "12.00%",
    tenure: "36 months",
    fee: "1%",
  },
  {
    lender: "HDFC Bank",
    amount: "₹12,00,000",
    rate: "13.50%",
    tenure: "24 months",
    fee: "1.5%",
  },
  {
    lender: "NBFC Capital One",
    amount: "₹12,00,000",
    rate: "14.00%",
    tenure: "24 months",
    fee: "2%",
  },
  {
    lender: "Fintech Lender",
    amount: "₹10,00,000",
    rate: "15.00%",
    tenure: "18 months",
    fee: "2.5%",
  },
];

const testimonials = [
  {
    name: "Rajesh Kumar",
    biz: "Kumar Textiles, Surat",
    text: "MesCro helped me get ₹12 lakh loan from HDFC Bank within 7 days. The credit score transparency was a game changer.",
  },
  {
    name: "Priya Sharma",
    biz: "Sharma Foods, Pune",
    text: "Comparing 5 lenders at once saved me months of running from bank to bank. Got the best rate in minutes.",
  },
  {
    name: "Mohammed Ali",
    biz: "Ali Auto Parts, Chennai",
    text: "My business credit score was 680 and MesCro still found me a suitable NBFC lender. Highly recommended.",
  },
];

export default function HomePage({ navigate }: Props) {
  return (
    <div>
      <Navbar navigate={navigate} />

      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EBF5FF] text-[#2F6FDF] text-xs font-semibold rounded-full mb-4">
                <span className="w-2 h-2 bg-[#2F6FDF] rounded-full" />
                Trusted by 10,000+ Indian MSMEs
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-[#0B1220] leading-tight mb-4">
                Empowering Indian MSMEs with Smart Credit &amp; Better Loans.
              </h1>
              <p className="text-lg text-[#374151] mb-8">
                Check your business credit score and compare loan offers from
                50+ banks and NBFCs — all in one place, in minutes.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate("login")}
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#27AE60] rounded-full hover:bg-[#219E55] transition-colors"
                >
                  Check My Free Score
                </button>
                <button
                  type="button"
                  onClick={() => navigate("login")}
                  className="px-6 py-3 text-sm font-semibold text-[#2F6FDF] border border-[#2F6FDF] rounded-full hover:bg-[#EBF5FF] transition-colors"
                >
                  Apply for Business Loan
                </button>
              </div>
              <div className="mt-8 flex items-center gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#0B1220]">10K+</div>
                  <div className="text-xs text-[#6B7280]">MSMEs Served</div>
                </div>
                <div className="w-px h-10 bg-[#E5E7EB]" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#0B1220]">50+</div>
                  <div className="text-xs text-[#6B7280]">Lender Partners</div>
                </div>
                <div className="w-px h-10 bg-[#E5E7EB]" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#0B1220]">
                    ₹500Cr+
                  </div>
                  <div className="text-xs text-[#6B7280]">Loans Disbursed</div>
                </div>
              </div>
            </div>
            {/* Hero Illustration */}
            <div className="flex justify-center">
              <div className="bg-[#F5F8FC] rounded-2xl p-6 w-full max-w-sm shadow-lg">
                <div className="bg-white rounded-xl p-4 shadow-sm mb-3">
                  <div className="text-xs text-[#6B7280] mb-1">
                    MesCro Credit Score
                  </div>
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-bold text-[#27AE60]">
                      742
                    </span>
                    <span className="text-sm text-[#6B7280] mb-1">/900</span>
                  </div>
                  <div className="text-xs font-semibold text-[#27AE60] mt-1">
                    Good Credit Profile ✓
                  </div>
                  <div className="mt-3 h-2 bg-[#E5E7EB] rounded-full">
                    <div
                      className="h-2 bg-gradient-to-r from-[#27AE60] to-[#2BB673] rounded-full"
                      style={{ width: "70%" }}
                    />
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm mb-3">
                  <div className="text-xs text-[#6B7280] mb-2">
                    Loan Eligibility
                  </div>
                  <div className="text-xl font-bold text-[#0B1220]">
                    ₹15,00,000
                  </div>
                  <div className="text-xs text-[#6B7280]">
                    at 12% p.a. | 24 months
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-xs text-[#6B7280] mb-2">Top Offer</div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-[#0B1220]">
                        State Bank of India
                      </div>
                      <div className="text-xs text-[#6B7280]">
                        12% p.a. • 36 months
                      </div>
                    </div>
                    <div className="w-6 h-6 bg-[#2F6FDF] rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[#F5F8FC] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0B1220] mb-3">
              How It Works
            </h2>
            <p className="text-[#6B7280]">Get funded in 4 simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Register Your Business",
                desc: "Provide basic details: PAN, GST number, and business information.",
              },
              {
                step: "02",
                title: "Get Your Credit Score",
                desc: "MesCro analyzes your financial data and generates a business credit score.",
              },
              {
                step: "03",
                title: "Compare Loan Offers",
                desc: "View and compare personalized loan offers from banks and NBFCs.",
              },
              {
                step: "04",
                title: "Receive Funds Quickly",
                desc: "Select the best loan offer and receive funds in your account swiftly.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-6 shadow-sm text-center"
              >
                <div className="w-12 h-12 bg-[#2F6FDF] rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-sm">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#0B1220] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#6B7280]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0B1220] mb-3">
              Platform Features
            </h2>
            <p className="text-[#6B7280]">
              Everything your business needs to access credit
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <BarChart2 className="w-6 h-6" />,
                title: "MSME Credit Score System",
                desc: "AI-powered credit scoring based on GST filings, bank statements, and bureau data.",
              },
              {
                icon: <TrendingUp className="w-6 h-6" />,
                title: "Multi-Bank Loan Marketplace",
                desc: "Compare live loan offers from 50+ banks and NBFCs in a single dashboard.",
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Fast Digital Applications",
                desc: "100% paperless loan application process. Apply in under 10 minutes.",
              },
              {
                icon: <BarChart2 className="w-6 h-6" />,
                title: "Financial Health Dashboard",
                desc: "Monitor your revenue trends, cashflow stability, and risk ratings.",
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Secure Data Processing",
                desc: "Bank-grade security with 256-bit encryption and RBI-compliant data handling.",
              },
            ].map((f, i) => (
              <div key={i} className="bg-[#F5F8FC] rounded-2xl p-6">
                <div className="w-10 h-10 bg-[#2F6FDF] text-white rounded-xl flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="text-base font-semibold text-[#0B1220] mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-[#6B7280]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-[#F5F8FC] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* MSMEs */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="w-10 h-10 bg-[#27AE60] rounded-xl flex items-center justify-center mb-4">
                <Users className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0B1220] mb-4">
                For MSME Businesses
              </h3>
              <ul className="space-y-3">
                {[
                  "Quick access to business loans",
                  "Compare multiple lenders in one place",
                  "Transparent interest rates",
                  "Higher loan approval chances",
                  "Free business credit score check",
                ].map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-2 text-sm text-[#374151]"
                  >
                    <CheckCircle className="w-4 h-4 text-[#27AE60] flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => navigate("login")}
                className="mt-6 w-full py-2 text-sm font-semibold text-white bg-[#27AE60] rounded-full hover:bg-[#219E55] transition-colors"
              >
                Register Business
              </button>
            </div>
            {/* Lenders */}
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <div className="w-10 h-10 bg-[#2F6FDF] rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0B1220] mb-4">
                For Banks & NBFCs
              </h3>
              <ul className="space-y-3">
                {[
                  "Verified MSME borrower database",
                  "Credit scoring and risk insights",
                  "Access to qualified loan leads",
                  "Risk analytics dashboard",
                  "Streamlined KYC and onboarding",
                ].map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-2 text-sm text-[#374151]"
                  >
                    <CheckCircle className="w-4 h-4 text-[#2F6FDF] flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => navigate("login")}
                className="mt-6 w-full py-2 text-sm font-semibold text-white bg-[#2F6FDF] rounded-full hover:bg-[#255CC0] transition-colors"
              >
                Become Lending Partner
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Marketplace */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#0B1220] mb-3">
              Loan Marketplace
            </h2>
            <p className="text-[#6B7280]">Compare & Apply for Top MSME Loans</p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB] shadow-sm">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F5F8FC] border-b border-[#E5E7EB]">
                  {[
                    "Lender",
                    "Loan Amount",
                    "Interest Rate",
                    "Tenure",
                    "Processing Fee",
                    "",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left text-xs font-semibold text-[#6B7280] px-4 py-3"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loanOffers.map((o, i) => (
                  <tr
                    key={i}
                    className="border-b border-[#E5E7EB] last:border-0 hover:bg-[#F5F8FC] transition-colors"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-[#2F6FDF] rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">
                            {o.lender[0]}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-[#0B1220]">
                          {o.lender}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm font-semibold text-[#0B1220]">
                      {o.amount}
                    </td>
                    <td className="px-4 py-4">
                      <span className="px-2 py-0.5 bg-[#EBF5FF] text-[#2F6FDF] text-xs font-semibold rounded-full">
                        {o.rate}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-[#374151]">
                      {o.tenure}
                    </td>
                    <td className="px-4 py-4 text-sm text-[#374151]">
                      {o.fee}
                    </td>
                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() => navigate("login")}
                        className="px-4 py-1.5 text-xs font-semibold text-white bg-[#27AE60] rounded-full hover:bg-[#219E55] transition-colors"
                      >
                        Apply Now
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#F5F8FC] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#0B1220] mb-2">
              Trusted by Indian MSMEs
            </h2>
            <p className="text-[#6B7280]">
              Real stories from business owners across India
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-sm text-[#374151] mb-4">"{t.text}"</p>
                <div>
                  <div className="text-sm font-semibold text-[#0B1220]">
                    {t.name}
                  </div>
                  <div className="text-xs text-[#6B7280]">{t.biz}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#2F6FDF] py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-3">
            Start Your MSME Credit Journey Today
          </h2>
          <p className="text-blue-100 mb-8">
            Join 10,000+ businesses who have already discovered better loans
            with MesCro.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              type="button"
              onClick={() => navigate("login")}
              className="px-6 py-3 text-sm font-semibold text-[#2F6FDF] bg-white rounded-full hover:bg-blue-50 transition-colors flex items-center gap-2"
            >
              Register Business <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate("login")}
              className="px-6 py-3 text-sm font-semibold text-white border border-white rounded-full hover:bg-white/10 transition-colors"
            >
              Become Lending Partner
            </button>
          </div>
        </div>
      </section>

      <Footer navigate={navigate} />
    </div>
  );
}
