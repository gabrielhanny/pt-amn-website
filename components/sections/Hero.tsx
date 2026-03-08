import Image from "next/image"

export default function Hero() {
  return (
    <section id="home" className="w-full bg-[#f3f6fb]">
      <div className="mx-auto max-w-360 px-5 py-10 md:px-12 md:py-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.18fr_1fr] lg:gap-16">
          <div className="max-w-185">
            <div className="mb-6 inline-flex items-center rounded-xl bg-blue-100 px-4 py-2 text-[14px] font-semibold text-blue-600">
              ✨ New Agency, Focused Execution
            </div>

            <h1 className="mb-8 bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-[56px] leading-[1.05] font-bold tracking-[-0.03em] text-transparent md:text-[72px] lg:text-[80px]">
              Grow Your Brand
              <br />
              with Smart Digital
              <br />
              Strategy
            </h1>

            <p className="mb-10 max-w-170 text-[22px] leading-[1.65] text-slate-500">
              Partner strategis untuk brand yang ingin bertumbuh measurable di digital
              landscape. Dari strategy hingga execution, kami fokus pada hasil yang
              terukur.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex h-14 items-center justify-center rounded-xl bg-slate-950 px-8 text-[18px] font-semibold text-white transition hover:opacity-90"
              >
                Konsultasi Gratis
                <span className="ml-3">→</span>
              </a>

              <a
                href="#portfolio"
                className="inline-flex h-14 items-center justify-center rounded-xl border border-slate-200 bg-white px-8 text-[18px] font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Lihat Portfolio
              </a>
            </div>
          </div>

          <div className="relative h-130 overflow-hidden rounded-[28px] md:h-155 lg:h-190">
            <Image
              src="/hero-office.png"
              alt="PT Anak Muda Nusantara Hero"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}