import { Building2, Mail, Users } from "lucide-react";
import { useState } from "react";
import type { Page } from "../App";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

interface Props {
  navigate: (p: Page) => void;
}

export default function ContactPage({ navigate }: Props) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div>
      <Navbar navigate={navigate} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#0B1220] mb-4">Contact Us</h1>
          <p className="text-lg text-[#374151]">
            We'd love to hear from you. Reach out for support, partnerships, or
            lender onboarding.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Form */}
          <div>
            {sent ? (
              <div className="bg-[#DCFCE7] border border-[#27AE60] rounded-2xl p-8 text-center">
                <div className="text-4xl mb-3">✓</div>
                <h3 className="text-lg font-bold text-[#0B1220] mb-2">
                  Message Sent!
                </h3>
                <p className="text-sm text-[#374151]">
                  We'll get back to you within 24 business hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl p-6 border border-[#E5E7EB] space-y-4"
              >
                <h2 className="text-lg font-bold text-[#0B1220]">
                  Send us a message
                </h2>
                {[
                  {
                    key: "name",
                    label: "Your Name",
                    type: "text",
                    placeholder: "Rajesh Kumar",
                  },
                  {
                    key: "email",
                    label: "Email Address",
                    type: "email",
                    placeholder: "rajesh@business.com",
                  },
                  {
                    key: "subject",
                    label: "Subject",
                    type: "text",
                    placeholder: "How can we help?",
                  },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-xs font-semibold text-[#374151] mb-1">
                      {f.label}
                    </label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form]}
                      onChange={(e) =>
                        setForm({ ...form, [f.key]: e.target.value })
                      }
                      className="w-full px-4 py-2.5 border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2F6FDF]"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-semibold text-[#374151] mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your query..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full px-4 py-2.5 border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#2F6FDF] resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 text-sm font-semibold text-white bg-[#2F6FDF] rounded-xl hover:bg-[#255CC0] transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-5">
            {[
              {
                icon: <Mail className="w-5 h-5 text-[#2F6FDF]" />,
                title: "Email Support",
                items: [
                  "support@mescro.in",
                  "Response within 24 hours",
                  "Mon–Fri, 9am–6pm IST",
                ],
              },
              {
                icon: <Users className="w-5 h-5 text-[#27AE60]" />,
                title: "Business Partnerships",
                items: [
                  "partnerships@mescro.in",
                  "Co-lending & referral programs",
                  "MSME ecosystem collaborations",
                ],
              },
              {
                icon: <Building2 className="w-5 h-5 text-[#8B5CF6]" />,
                title: "Lender Onboarding",
                items: [
                  "lenders@mescro.in",
                  "Onboard your institution in 48 hours",
                  "Dedicated relationship manager",
                ],
              },
            ].map((c, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-5 border border-[#E5E7EB] flex items-start gap-4"
              >
                <div className="w-9 h-9 bg-[#F5F8FC] rounded-xl flex items-center justify-center flex-shrink-0">
                  {c.icon}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0B1220] mb-1">
                    {c.title}
                  </h3>
                  {c.items.map((item, j) => (
                    <p key={j} className="text-xs text-[#6B7280]">
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer navigate={navigate} />
    </div>
  );
}
