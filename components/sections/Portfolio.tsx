export default function Portfolio() {
  return (
    <section id="portfolio" className="w-full bg-[#f3f6fb]">
      <div className="mx-auto max-w-360 px-5 py-14 md:px-12 md:py-18">
        <div className="mb-14 text-center">
          <h2 className="mb-4 text-[40px] font-bold tracking-[-0.02em] text-slate-950 md:text-[56px]">
            Featured Work
          </h2>
          <p className="mx-auto max-w-190 text-[20px] leading-[1.7] text-slate-500 md:text-[22px]">
            Portfolio kami saat ini: Parfum Dorme (klien pertama)
          </p>
        </div>

        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="flex min-h-10 items-center justify-center bg-linear-to-br from-fuchsia-100 via-purple-50 to-pink-100 p-10 md:min-h-105">
              <div className="text-center">
                <h3 className="bg-linear-to-r from-fuchsia-600 via-purple-600 to-pink-500 bg-clip-text text-[64px] font-bold tracking-[-0.03em] text-transparent md:text-[84px]">
                  Dorme
                </h3>
                <p className="mt-2 text-[18px] text-slate-500 md:text-[20px]">
                  Luxury Perfume Brand
                </p>
              </div>
            </div>

            <div className="flex items-center p-8 md:p-12">
              <div className="max-w-150">
                <div className="mb-6 inline-flex rounded-xl bg-slate-950 px-4 py-2 text-[14px] font-semibold text-white">
                  Case Study
                </div>

                <h3 className="mb-5 text-[32px] font-bold tracking-[-0.02em] text-slate-950 md:text-[40px]">
                  Parfum Dorme
                </h3>

                <p className="mb-8 text-[20px] leading-[1.7] text-slate-500">
                  Membangun brand presence dari nol dengan integrated digital strategy.
                  Dari content planning hingga ads execution, kami membantu Dorme
                  mencapai early traction yang konsisten.
                </p>

                <a
                  href="#contact"
                  className="inline-flex h-14 items-center justify-center rounded-xl border border-slate-200 bg-white px-8 text-[18px] font-semibold text-slate-900 transition hover:bg-slate-50"
                >
                  See Case Study
                  <span className="ml-3">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}