import {
  BarChart2,
  ChevronRight,
  CreditCard,
  LayoutDashboard,
  Loader2,
  LogOut,
  Settings,
  Shield,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Page } from "../App";
import type { LoanOffer } from "../backend";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface Props {
  navigate: (p: Page) => void;
}

const MOCK_REVENUE = [
  { month: "Apr", revenue: 320000 },
  { month: "May", revenue: 410000 },
  { month: "Jun", revenue: 380000 },
  { month: "Jul", revenue: 490000 },
  { month: "Aug", revenue: 460000 },
  { month: "Sep", revenue: 520000 },
  { month: "Oct", revenue: 580000 },
  { month: "Nov", revenue: 620000 },
  { month: "Dec", revenue: 700000 },
  { month: "Jan", revenue: 680000 },
  { month: "Feb", revenue: 740000 },
  { month: "Mar", revenue: 790000 },
];

const CASHFLOW_DATA = [
  { month: "Q1", value: 85 },
  { month: "Q2", value: 72 },
  { month: "Q3", value: 91 },
  { month: "Q4", value: 88 },
];

const MOCK_OFFERS: LoanOffer[] = [
  {
    lender: "State Bank of India",
    amount: BigInt(1500000),
    interestRate: 12.0,
    tenure: BigInt(36),
    processingFee: BigInt(15000),
  },
  {
    lender: "HDFC Bank",
    amount: BigInt(1200000),
    interestRate: 13.5,
    tenure: BigInt(24),
    processingFee: BigInt(18000),
  },
  {
    lender: "NBFC Capital One",
    amount: BigInt(1000000),
    interestRate: 14.0,
    tenure: BigInt(24),
    processingFee: BigInt(20000),
  },
  {
    lender: "Fintech Lender",
    amount: BigInt(1000000),
    interestRate: 15.0,
    tenure: BigInt(18),
    processingFee: BigInt(25000),
  },
];

function formatINR(n: bigint | number): string {
  const num = typeof n === "bigint" ? Number(n) : n;
  return `₹${num.toLocaleString("en-IN")}`;
}

function CreditScoreGauge({ score }: { score: number }) {
  const min = 300;
  const max = 900;
  const pct = (score - min) / (max - min);
  const cx = 100;
  const cy = 90;
  const r = 70;
  const startAngle = Math.PI;
  const endAngle = 2 * Math.PI;
  const angle = startAngle + pct * (endAngle - startAngle);
  const x = cx + r * Math.cos(angle);
  const y = cy + r * Math.sin(angle);
  const color = score >= 700 ? "#27AE60" : score >= 600 ? "#F59E0B" : "#EF4444";
  const label =
    score >= 750
      ? "Excellent"
      : score >= 700
        ? "Good"
        : score >= 600
          ? "Fair"
          : "Poor";

  const arcPath = (
    from: number,
    to: number,
    color: string,
    strokeWidth: number,
  ) => {
    const x1 = cx + r * Math.cos(from);
    const y1 = cy + r * Math.sin(from);
    const x2 = cx + r * Math.cos(to);
    const y2 = cy + r * Math.sin(to);
    const large = to - from > Math.PI ? 1 : 0;
    return (
      <path
        d={`M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    );
  };

  return (
    <div className="flex flex-col items-center">
      <svg width="200" height="110" viewBox="0 0 200 110">
        {arcPath(Math.PI, 2 * Math.PI, "#E5E7EB", 14)}
        {arcPath(Math.PI, angle, color, 14)}
        <circle cx={x} cy={y} r={7} fill={color} />
      </svg>
      <div className="-mt-6 text-center">
        <div className="text-4xl font-bold" style={{ color }}>
          {score}
        </div>
        <div className="text-sm text-[#6B7280]">out of 900</div>
        <div className="text-sm font-semibold mt-1" style={{ color }}>
          {label} Credit Profile
        </div>
      </div>
    </div>
  );
}

export default function MsmeDashboard({ navigate }: Props) {
  const [activeSection, setActiveSection] = useState("overview");
  const [offers, setOffers] = useState<LoanOffer[]>(MOCK_OFFERS);
  const [applying, setApplying] = useState("");
  const [applied, setApplied] = useState<Set<string>>(new Set());
  const { clear } = useInternetIdentity();
  const { actor } = useActor();

  useEffect(() => {
    if (!actor) return;
    actor
      .getLoanOffers()
      .then((o) => {
        if (o.length > 0) setOffers(o);
      })
      .catch(() => {});
  }, [actor]);

  const handleApply = async (offer: LoanOffer) => {
    if (!actor) return;
    setApplying(offer.lender);
    try {
      await actor.applyForLoan(offer.lender, offer.amount);
      setApplied((prev) => new Set([...prev, offer.lender]));
    } catch {}
    setApplying("");
  };

  const navItems = [
    {
      id: "overview",
      icon: <LayoutDashboard className="w-5 h-5" />,
      label: "Dashboard",
    },
    {
      id: "credit",
      icon: <CreditCard className="w-5 h-5" />,
      label: "Credit Score",
    },
    {
      id: "loans",
      icon: <TrendingUp className="w-5 h-5" />,
      label: "Loan Marketplace",
    },
    {
      id: "health",
      icon: <BarChart2 className="w-5 h-5" />,
      label: "Financial Health",
    },
    {
      id: "settings",
      icon: <Settings className="w-5 h-5" />,
      label: "Settings",
    },
  ];

  return (
    <div className="flex h-screen bg-[#F5F8FC] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-[#E5E7EB] flex flex-col hidden md:flex">
        <div className="p-6 border-b border-[#E5E7EB]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#2F6FDF] rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-[#0B1220]">MesCro</span>
          </div>
          <div className="mt-3 text-xs text-[#6B7280]">MSME Dashboard</div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeSection === item.id
                  ? "bg-[#EBF5FF] text-[#2F6FDF]"
                  : "text-[#374151] hover:bg-[#F5F8FC]"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-[#E5E7EB]">
          <button
            type="button"
            onClick={() => {
              clear();
              navigate("home");
            }}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Bar */}
        <div className="bg-white border-b border-[#E5E7EB] px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg font-bold text-[#0B1220]">
            {navItems.find((n) => n.id === activeSection)?.label || "Dashboard"}
          </h1>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#27AE60] rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">M</span>
            </div>
            <span className="text-sm font-medium text-[#374151]">
              My Business
            </span>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Overview / Credit */}
          {(activeSection === "overview" || activeSection === "credit") && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Credit Score Card */}
              <div className="md:col-span-1 bg-white rounded-2xl p-6 shadow-sm border border-[#E5E7EB]">
                <h3 className="text-sm font-semibold text-[#374151] mb-4">
                  MesCro Credit Score
                </h3>
                <CreditScoreGauge score={742} />
                <div className="mt-4 space-y-2">
                  <div className="text-xs font-semibold text-[#374151] mb-2">
                    Score Factors
                  </div>
                  {[
                    { label: "GST Compliance", value: 92 },
                    { label: "Payment History", value: 85 },
                    { label: "Credit Utilisation", value: 68 },
                  ].map((f) => (
                    <div key={f.label}>
                      <div className="flex justify-between text-xs text-[#6B7280] mb-1">
                        <span>{f.label}</span>
                        <span>{f.value}%</span>
                      </div>
                      <div className="h-1.5 bg-[#E5E7EB] rounded-full">
                        <div
                          className="h-1.5 bg-[#27AE60] rounded-full"
                          style={{ width: `${f.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Loan Eligibility */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E5E7EB]">
                <h3 className="text-sm font-semibold text-[#374151] mb-4">
                  Loan Eligibility
                </h3>
                <div className="text-3xl font-bold text-[#0B1220] mb-1">
                  ₹15,00,000
                </div>
                <div className="text-xs text-[#6B7280] mb-4">
                  Maximum eligible loan amount
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-[#E5E7EB]">
                    <span className="text-xs text-[#6B7280]">
                      Recommended Tenure
                    </span>
                    <span className="text-sm font-semibold text-[#0B1220]">
                      24 months
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-[#E5E7EB]">
                    <span className="text-xs text-[#6B7280]">
                      Best Interest Rate
                    </span>
                    <span className="text-sm font-semibold text-[#27AE60]">
                      12% p.a.
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-xs text-[#6B7280]">
                      Est. Monthly EMI
                    </span>
                    <span className="text-sm font-semibold text-[#0B1220]">
                      ₹70,531
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSection("loans")}
                  className="mt-4 w-full py-2 text-xs font-semibold text-white bg-[#27AE60] rounded-full hover:bg-[#219E55] transition-colors flex items-center justify-center gap-1"
                >
                  View Loan Offers <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E5E7EB]">
                <h3 className="text-sm font-semibold text-[#374151] mb-4">
                  Recent Activity
                </h3>
                <div className="space-y-3">
                  {[
                    {
                      action: "Credit score updated",
                      time: "2 hours ago",
                      color: "#27AE60",
                    },
                    {
                      action: "New loan offer from HDFC",
                      time: "1 day ago",
                      color: "#2F6FDF",
                    },
                    {
                      action: "GST data synced",
                      time: "3 days ago",
                      color: "#6B7280",
                    },
                    {
                      action: "Profile verified",
                      time: "1 week ago",
                      color: "#27AE60",
                    },
                  ].map((a, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div
                        className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                        style={{ background: a.color }}
                      />
                      <div>
                        <div className="text-xs font-medium text-[#374151]">
                          {a.action}
                        </div>
                        <div className="text-xs text-[#6B7280]">{a.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Loans Section */}
          {(activeSection === "overview" || activeSection === "loans") && (
            <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E5E7EB]">
                <h3 className="text-sm font-semibold text-[#374151]">
                  Loan Marketplace
                </h3>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Personalized offers based on your credit profile
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#F5F8FC] border-b border-[#E5E7EB]">
                      {[
                        "Lender",
                        "Loan Amount",
                        "Interest Rate",
                        "Tenure",
                        "Processing Fee",
                        "Action",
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
                    {offers.map((o, i) => (
                      <tr
                        key={i}
                        className="border-b border-[#E5E7EB] last:border-0 hover:bg-[#F5F8FC]"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 bg-[#2F6FDF] rounded-full flex items-center justify-center">
                              <span className="text-white text-xs font-bold">
                                {o.lender[0]}
                              </span>
                            </div>
                            <span className="text-sm font-medium text-[#0B1220]">
                              {o.lender}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold text-[#0B1220]">
                          {formatINR(o.amount)}
                        </td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 bg-[#EBF5FF] text-[#2F6FDF] text-xs font-semibold rounded-full">
                            {o.interestRate}%
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-[#374151]">
                          {o.tenure.toString()} months
                        </td>
                        <td className="px-4 py-3 text-sm text-[#374151]">
                          {formatINR(o.processingFee)}
                        </td>
                        <td className="px-4 py-3">
                          {applied.has(o.lender) ? (
                            <span className="px-3 py-1 bg-[#DCFCE7] text-[#27AE60] text-xs font-semibold rounded-full">
                              Applied ✓
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleApply(o)}
                              disabled={applying === o.lender}
                              className="flex items-center gap-1 px-3 py-1 text-xs font-semibold text-white bg-[#27AE60] rounded-full hover:bg-[#219E55] disabled:opacity-60 transition-colors"
                            >
                              {applying === o.lender && (
                                <Loader2 className="w-3 h-3 animate-spin" />
                              )}
                              Apply Now
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Financial Health */}
          {(activeSection === "overview" || activeSection === "health") && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E5E7EB]">
                <h3 className="text-sm font-semibold text-[#374151] mb-4">
                  Revenue Trend (Last 12 Months)
                </h3>
                <ResponsiveContainer width="100%" height={180}>
                  <AreaChart data={MOCK_REVENUE}>
                    <defs>
                      <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="5%"
                          stopColor="#2F6FDF"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#2F6FDF"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 11, fill: "#6B7280" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "#6B7280" }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
                    />
                    <Tooltip
                      formatter={(v: number) => [
                        `₹${v.toLocaleString("en-IN")}`,
                        "Revenue",
                      ]}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#2F6FDF"
                      strokeWidth={2}
                      fill="url(#rev)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E5E7EB]">
                <h3 className="text-sm font-semibold text-[#374151] mb-4">
                  Cashflow Stability
                </h3>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={CASHFLOW_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 11, fill: "#6B7280" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "#6B7280" }}
                      axisLine={false}
                      tickLine={false}
                      domain={[0, 100]}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip
                      formatter={(v: number) => [`${v}%`, "Stability"]}
                    />
                    <Bar dataKey="value" fill="#27AE60" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-[#6B7280]">
                    Overall Risk Rating
                  </span>
                  <span className="px-3 py-1 bg-[#DCFCE7] text-[#27AE60] text-xs font-semibold rounded-full">
                    Low Risk
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
