import { Target, Palette, Megaphone, Code2 } from "lucide-react"
import { services } from "./servicesData"

export default function Services() {
  return (
    <section id="services" className="w-full bg-[#f3f6fb]">
      <div className="mx-auto max-w-360 px-5 py-14 md:px-12 md:py-18">
        <div className="mb-14 flex flex-wrap items-center justify-center gap-10 border-b border-gray-200 pb-10">
          <div className="flex items-center gap-3 text-[18px] font-semibold text-slate-900">
            <Target className="h-6 w-6 text-blue-500" />
            <span>Strategy</span>
          </div>

          <div className="flex items-center gap-3 text-[18px] font-semibold text-slate-900">
            <Palette className="h-6 w-6 text-violet-500" />
            <span>Creative</span>
          </div>

          <div className="flex items-center gap-3 text-[18px] font-semibold text-slate-900">
            <Megaphone className="h-6 w-6 text-pink-500" />
            <span>Ads</span>
          </div>

          <div className="flex items-center gap-3 text-[18px] font-semibold text-slate-900">
            <Code2 className="h-6 w-6 text-emerald-500" />
            <span>Web</span>
          </div>
        </div>

        <div className="mb-14 text-center">
          <h2 className="mb-4 text-[40px] font-bold tracking-[-0.02em] text-slate-950 md:text-[56px]">
            Services Kami
          </h2>
          <p className="mx-auto max-w-190 text-[20px] leading-[1.7] text-slate-500 md:text-[22px]">
            Solusi digital terintegrasi untuk membantu brand Anda bertumbuh
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <div
                key={service.title}
                className="rounded-[20px] border border-slate-200 bg-white p-8 shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)]"
              >
                <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-blue-500 via-indigo-500 to-purple-500 text-white">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mb-3 text-[20px] font-bold text-slate-950">
                  {service.title}
                </h3>

                <p className="text-[18px] leading-[1.7] text-slate-500">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}