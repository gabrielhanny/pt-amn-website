import { Check } from "lucide-react"
import { pricingPlans } from "./pricingData"

export default function Pricing() {
  return (
    <section id="pricing" className="w-full bg-[#f3f6fb]">
      <div className="mx-auto max-w-360 px-5 py-14 md:px-12 md:py-18">
        <div className="mb-14 text-center">
          <h2 className="mb-4 text-[40px] font-bold tracking-[-0.02em] text-slate-950 md:text-[56px]">
            Investment Packages
          </h2>
          <p className="mx-auto max-w-190 text-[20px] leading-[1.7] text-slate-500 md:text-[22px]">
            Pilih paket yang sesuai dengan tahap growth brand Anda
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 xl:grid-cols-3 xl:items-start">
          {pricingPlans.map((plan) => (
            <div
              key={plan.title}
              className={`relative rounded-3xl p-8 transition hover:-translate-y-2 ${
                plan.featured
                  ? "border-2 border-indigo-500 bg-linear-to-b from-indigo-50 via-white to-purple-50 shadow-[0_20px_50px_rgba(99,102,241,0.18)]"
                  : "border border-slate-200 bg-linear-to-b from-white to-blue-50 shadow-[0_8px_20px_rgba(15,23,42,0.06)]"
              }`}
            >
              {plan.featured && plan.badge && (
                <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 px-4 py-2 text-[14px] font-semibold text-white shadow-lg">
                  {plan.badge}
                </div>
              )}

              <h3 className="mb-2 text-[28px] font-bold tracking-[-0.02em] text-slate-950">
                {plan.title}
              </h3>

              <p className="mb-3 text-[16px] text-slate-500">{plan.duration}</p>

              <p className="mb-8 text-[36px] font-bold tracking-[-0.03em] text-slate-950 md:text-[40px]">
                {plan.price}
              </p>

              <ul className="mb-8 space-y-4">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-[18px] text-slate-900"
                  >
                    <Check className="mt-1 h-5 w-5 shrink-0 text-green-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`inline-flex h-13 w-full items-center justify-center rounded-xl border text-[18px] font-semibold transition ${
                  plan.featured
                    ? "border-transparent bg-linear-to-r from-indigo-600 to-purple-600 text-white hover:opacity-90"
                    : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
                }`}
              >
                Mulai Konsultasi
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-[16px] text-slate-500">
          *Harga demo, bisa menyesuaikan kebutuhan.
        </p>
      </div>
    </section>
  )
}