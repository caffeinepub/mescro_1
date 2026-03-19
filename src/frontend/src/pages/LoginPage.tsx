import { Building2, Loader2, Shield } from "lucide-react";
import { useState } from "react";
import type { Page } from "../App";
import { Type__1 } from "../backend";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface Props {
  navigate: (p: Page) => void;
}

export default function LoginPage({ navigate }: Props) {
  const [activeTab, setActiveTab] = useState<"msme" | "lender">("msme");
  const [name, setName] = useState("");
  const [registering, setRegistering] = useState(false);
  const [showRegForm, setShowRegForm] = useState(false);
  const [error, setError] = useState("");

  const { identity, login, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const { actor } = useActor();

  const handleLogin = async () => {
    if (!identity) {
      login();
      return;
    }
    // Already authenticated - check profile
    if (!actor) return;
    try {
      const profile = await actor.getCallerUserProfile();
      if (!profile) {
        setShowRegForm(true);
      } else {
        if (profile.role === Type__1.msme) navigate("dashboard");
        else navigate("lender");
      }
    } catch {
      setShowRegForm(true);
    }
  };

  const handleRegister = async () => {
    if (!name.trim() || !actor) return;
    setRegistering(true);
    setError("");
    try {
      const role = activeTab === "msme" ? Type__1.msme : Type__1.lender;
      await actor.register(name.trim(), role);
      if (activeTab === "msme") navigate("dashboard");
      else navigate("lender");
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Registration failed. Please try again.",
      );
    } finally {
      setRegistering(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] px-6 py-4">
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
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] w-full max-w-md p-8">
          <h1 className="text-2xl font-bold text-[#0B1220] mb-2">
            Welcome to MesCro
          </h1>
          <p className="text-sm text-[#6B7280] mb-6">
            India's Smart Credit Platform for MSMEs
          </p>

          {/* Tabs */}
          <div className="flex rounded-xl bg-[#F5F8FC] p-1 mb-6">
            <button
              type="button"
              onClick={() => setActiveTab("msme")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-semibold rounded-lg transition-all ${
                activeTab === "msme"
                  ? "bg-white text-[#2F6FDF] shadow-sm"
                  : "text-[#6B7280]"
              }`}
            >
              <Building2 className="w-4 h-4" />
              MSME Business
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("lender")}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-semibold rounded-lg transition-all ${
                activeTab === "lender"
                  ? "bg-white text-[#2F6FDF] shadow-sm"
                  : "text-[#6B7280]"
              }`}
            >
              <Shield className="w-4 h-4" />
              Lender / NBFC
            </button>
          </div>

          {!showRegForm ? (
            <div>
              <div className="bg-[#F5F8FC] rounded-xl p-4 mb-6 text-sm text-[#374151]">
                {activeTab === "msme"
                  ? "Log in with Internet Identity to access your business credit score, loan marketplace, and financial dashboard."
                  : "Log in as a lender to view MSME loan requests, credit scores, and manage loan proposals."}
              </div>
              {!identity ? (
                <button
                  type="button"
                  onClick={login}
                  disabled={isLoggingIn || isInitializing}
                  className="w-full py-3 text-sm font-semibold text-white bg-[#2F6FDF] rounded-xl hover:bg-[#255CC0] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {(isLoggingIn || isInitializing) && (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  )}
                  {isLoggingIn
                    ? "Connecting..."
                    : "Login with Internet Identity"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleLogin}
                  className="w-full py-3 text-sm font-semibold text-white bg-[#27AE60] rounded-xl hover:bg-[#219E55] transition-colors flex items-center justify-center gap-2"
                >
                  Continue to Dashboard
                </button>
              )}
              <p className="text-xs text-center text-[#6B7280] mt-4">
                Secured by Internet Computer Protocol · No passwords required
              </p>
            </div>
          ) : (
            <div>
              <h2 className="text-lg font-semibold text-[#0B1220] mb-4">
                {activeTab === "msme"
                  ? "Register Your Business"
                  : "Register as Lender"}
              </h2>
              <div className="mb-4">
                <label className="block text-sm font-medium text-[#374151] mb-1">
                  {activeTab === "msme" ? "Business Name" : "Institution Name"}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={
                    activeTab === "msme"
                      ? "e.g. Kumar Textiles Pvt Ltd"
                      : "e.g. HDFC Bank"
                  }
                  className="w-full px-4 py-3 border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2F6FDF]"
                />
              </div>
              {error && <p className="text-xs text-red-500 mb-3">{error}</p>}
              <button
                type="button"
                onClick={handleRegister}
                disabled={registering || !name.trim()}
                className="w-full py-3 text-sm font-semibold text-white bg-[#2F6FDF] rounded-xl hover:bg-[#255CC0] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {registering && <Loader2 className="w-4 h-4 animate-spin" />}
                {registering ? "Registering..." : "Complete Registration"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
