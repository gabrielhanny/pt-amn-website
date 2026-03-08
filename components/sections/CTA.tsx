export default function CTA() {
  return (
    <section
      id="cta"
      className="w-full bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600"
    >
      <div className="mx-auto max-w-360 px-5 py-20 text-center text-white md:px-12">
        
        <h2 className="mb-6 text-[36px] font-bold tracking-[-0.02em] md:text-[48px]">
          Ready to Grow Your Brand?
        </h2>

        <p className="mx-auto mb-10 max-w-180 text-[20px] leading-[1.7] text-white/90 md:text-[22px]">
          Mari diskusi bagaimana kami bisa membantu brand Anda mencapai target growth
        </p>

        <a
          href="https://wa.me/6285236724068"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-14 items-center justify-center rounded-xl bg-white px-8 text-[18px] font-semibold text-slate-900 transition hover:scale-[1.03]"
        >
          Book Free Consultation
          <span className="ml-3">→</span>
        </a>

      </div>
    </section>
  )
}