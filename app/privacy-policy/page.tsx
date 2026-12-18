import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { sectionsData } from "@/types/site";
import { Reveal } from "@/components/ui/Motion";

export const metadata = {
  title: "Privacy Policy | AgriVanta",
  description:
    "Learn how AgriVanta collects, protects, and manages farm telemetry, agronomy records, and personal contact information.",
};

const POLICY_SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "When you request a farm audit, subscribe to agronomy updates, or deploy AgriVanta IoT sensors and autonomous drones, we collect contact details (name, email, phone number, farm location) along with agronomic field telemetry such as soil moisture, EC, pH, and multispectral imagery.",
  },
  {
    title: "2. How We Use Your Data",
    body: "Your farm and contact data is used strictly to deliver precision agronomy recommendations, calibrate irrigation and variable-rate prescriptions, provide 24-hour regional support, and improve crop yield modeling.",
  },
  {
    title: "3. Farm Data Ownership & Security",
    body: "Growers retain full ownership of all field telemetry, boundary maps, and harvest records generated on their farms. All data is encrypted in transit and at rest, and we never sell or share identifiable farm data with third-party brokers.",
  },
  {
    title: "4. Cookies & Analytics",
    body: "Our website uses essential session cookies to ensure smooth navigation and remember your preferences. You can control cookie settings through your browser at any time.",
  },
  {
    title: "5. Your Rights & Contact",
    body: "You may request access to, correction of, or deletion of your personal and farm records at any time by contacting our support desk.",
  },
];

export default function PrivacyPolicyPage() {
  const brand = sectionsData.Global?.variants?.AgriVantaGlobal1;

  return (
    <div>
      <PageHero
        title="PRIVACY POLICY"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="py-12 lg:py-16 bg-[#F7F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Reveal>
            <div className="rounded-3xl bg-white border border-emerald-950/10 p-7 sm:p-10 shadow-sm space-y-8">
              <div className="border-b border-slate-100 pb-5 space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E08E26]">
                  Last Updated: 2026
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase text-[#0B3B2E]">
                  Your Farm &amp; Personal Data Privacy
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  At {brand?.name ?? "AgriVanta"}, we respect grower privacy and
                  protect every byte of agronomic and personal data entrusted to us.
                </p>
              </div>

              <div className="space-y-6">
                {POLICY_SECTIONS.map((sec, idx) => (
                  <Reveal key={sec.title} delay={idx * 70}>
                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-lg text-[#0B3B2E]">
                        {sec.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {sec.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
