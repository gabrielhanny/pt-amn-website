export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full bg-[#f3f6fb]">
      <div className="mx-auto max-w-360 px-5 py-14 md:px-12 md:py-18">
        
        <div className="mb-14 text-center">
          <h2 className="mb-4 text-[40px] font-bold tracking-[-0.02em] text-slate-950 md:text-[56px]">
            What Clients Say
          </h2>

          <p className="text-[20px] text-slate-500">
            (Sample testimonials for demo)
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

          {/* Testimonial 1 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_8px_20px_rgba(15,23,42,0.05)]">
            <p className="text-[20px] leading-[1.7] text-slate-500 italic">
              "Kerjasama yang sangat profesional. Tim responsif dan hasil
              memuaskan."
            </p>

            <div className="mt-6">
              <p className="text-[18px] font-semibold text-slate-950">
                Sarah Johnson
              </p>

              <p className="text-[16px] text-slate-500">
                Marketing Director - Tech Startup
              </p>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_8px_20px_rgba(15,23,42,0.05)]">
            <p className="text-[20px] leading-[1.7] text-slate-500 italic">
              "ROI dari campaign mereka sangat impressive. Highly recommended!"
            </p>

            <div className="mt-6">
              <p className="text-[18px] font-semibold text-slate-950">
                Budi Santoso
              </p>

              <p className="text-[16px] text-slate-500">
                Founder - E-commerce Brand
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}