import {
  BarChart2,
  FileText,
  LayoutDashboard,
  Loader2,
  LogOut,
  Settings,
  Shield,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { Page } from "../App";
import { Type } from "../backend";
import type { LoanApplication } from "../backend";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface Props {
  navigate: (p: Page) => void;
}

const MOCK_APPS: LoanApplication[] = [
  {
    msmeId: { toString: () => "abc123" } as any,
    msmeBusinessName: "Kumar Textiles Pvt Ltd",
    creditScore: BigInt(742),
    lender: "State Bank of India",
    amount: BigInt(1500000),
    status: Type.pending,
  },
  {
    msmeId: { toString: () => "def456" } as any,
    msmeBusinessName: "Sharma Foods",
    creditScore: BigInt(685),
    lender: "HDFC Bank",
    amount: BigInt(1200000),
    status: Type.pending,
  },
  {
    msmeId: { toString: () => "ghi789" } as any,
    msmeBusinessName: "Ali Auto Parts",
    creditScore: BigInt(720),
    lender: "NBFC Capital One",
    amount: BigInt(1000000),
    status: Type.approved,
  },
  {
    msmeId: { toString: () => "jkl012" } as any,
    msmeBusinessName: "Singh Pharma",
    creditScore: BigInt(610),
    lender: "Fintech Lender",
    amount: BigInt(800000),
    status: Type.rejected,
  },
  {
    msmeId: { toString: () => "mno345" } as any,
    msmeBusinessName: "Verma Engineering",
    creditScore: BigInt(760),
    lender: "State Bank of India",
    amount: BigInt(2000000),
    status: Type.proposed,
  },
];

function formatINR(n: bigint): string {
  return `₹${Number(n).toLocaleString("en-IN")}`;
}

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  proposed: "bg-blue-100 text-[#2F6FDF]",
};

export default function LenderDashboard({ navigate }: Props) {
  const [activeSection, setActiveSection] = useState("requests");
  const [apps, setApps] = useState<LoanApplication[]>(MOCK_APPS);
  const [updating, setUpdating] = useState("");
  const { clear } = useInternetIdentity();
  const { actor } = useActor();

  useEffect(() => {
    if (!actor) return;
    actor
      .getLoanApplications()
      .then((a) => {
        if (a.length > 0) setApps(a);
      })
      .catch(() => {});
  }, [actor]);

  const handleStatus = async (app: LoanApplication, status: Type) => {
    if (!actor) return;
    const key = `${app.msmeId.toString()}-${status}`;
    setUpdating(key);
    try {
      await actor.updateLoanStatus(app.msmeId, status);
      setApps((prev) =>
        prev.map((a) =>
          a.msmeId.toString() === app.msmeId.toString() ? { ...a, status } : a,
        ),
      );
    } catch {}
    setUpdating("");
  };

  const total = apps.length;
  const approved = apps.filter((a) => a.status === Type.approved).length;
  const pending = apps.filter((a) => a.status === Type.pending).length;

  const navItems = [
    {
      id: "requests",
      icon: <FileText className="w-5 h-5" />,
      label: "Loan Requests",
    },
    {
      id: "analytics",
      icon: <BarChart2 className="w-5 h-5" />,
      label: "Analytics",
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
          <div className="mt-3 text-xs text-[#6B7280]">Lender Dashboard</div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <button
            type="button"
            onClick={() => setActiveSection("overview")}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeSection === "overview" ? "bg-[#EBF5FF] text-[#2F6FDF]" : "text-[#374151] hover:bg-[#F5F8FC]"}`}
          >
            <LayoutDashboard className="w-5 h-5" /> Overview
          </button>
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeSection === item.id ? "bg-[#EBF5FF] text-[#2F6FDF]" : "text-[#374151] hover:bg-[#F5F8FC]"}`}
            >
              {item.icon} {item.label}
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
            <LogOut className="w-5 h-5" /> Log Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        <div className="bg-white border-b border-[#E5E7EB] px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg font-bold text-[#0B1220]">Lender Dashboard</h1>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#2F6FDF] rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">L</span>
            </div>
            <span className="text-sm font-medium text-[#374151]">
              My Institution
            </span>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Total Applications", value: total, color: "#2F6FDF" },
              { label: "Approved", value: approved, color: "#27AE60" },
              { label: "Pending Review", value: pending, color: "#F59E0B" },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white rounded-2xl p-4 shadow-sm border border-[#E5E7EB] text-center"
              >
                <div className="text-3xl font-bold" style={{ color: s.color }}>
                  {s.value}
                </div>
                <div className="text-xs text-[#6B7280] mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Loan Applications Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E5E7EB]">
              <h3 className="text-sm font-semibold text-[#374151]">
                Loan Requests from MSMEs
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F5F8FC] border-b border-[#E5E7EB]">
                    {[
                      "Business Name",
                      "Credit Score",
                      "Loan Amount",
                      "Lender",
                      "Status",
                      "Actions",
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
                  {apps.map((a, i) => (
                    <tr
                      key={i}
                      className="border-b border-[#E5E7EB] last:border-0 hover:bg-[#F5F8FC] transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 bg-[#F5F8FC] border border-[#E5E7EB] rounded-full flex items-center justify-center">
                            <span className="text-xs font-bold text-[#374151]">
                              {(a.msmeBusinessName || "?")[0]}
                            </span>
                          </div>
                          <span className="text-sm font-medium text-[#0B1220]">
                            {a.msmeBusinessName || "Unknown"}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-sm font-bold ${a.creditScore && Number(a.creditScore) >= 700 ? "text-[#27AE60]" : a.creditScore && Number(a.creditScore) >= 600 ? "text-amber-500" : "text-red-500"}`}
                        >
                          {a.creditScore?.toString() || "N/A"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold text-[#0B1220]">
                        {formatINR(a.amount)}
                      </td>
                      <td className="px-4 py-3 text-sm text-[#374151]">
                        {a.lender}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 text-xs font-semibold rounded-full capitalize ${STATUS_STYLES[a.status] || "bg-gray-100 text-gray-600"}`}
                        >
                          {a.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {a.status === Type.pending && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleStatus(a, Type.approved)}
                                disabled={!!updating}
                                className="px-2 py-1 text-xs font-semibold text-white bg-[#27AE60] rounded-lg hover:bg-[#219E55] disabled:opacity-60 flex items-center gap-0.5 transition-colors"
                              >
                                {updating ===
                                  `${a.msmeId.toString()}-approved` && (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                )}
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => handleStatus(a, Type.rejected)}
                                disabled={!!updating}
                                className="px-2 py-1 text-xs font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 disabled:opacity-60 transition-colors"
                              >
                                Reject
                              </button>
                              <button
                                type="button"
                                onClick={() => handleStatus(a, Type.proposed)}
                                disabled={!!updating}
                                className="px-2 py-1 text-xs font-semibold text-[#2F6FDF] border border-[#2F6FDF] rounded-lg hover:bg-[#EBF5FF] disabled:opacity-60 transition-colors"
                              >
                                Propose
                              </button>
                            </>
                          )}
                          {a.status !== Type.pending && (
                            <span className="text-xs text-[#6B7280]">
                              Action taken
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
