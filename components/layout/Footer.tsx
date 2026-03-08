export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-360 px-5 py-14 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <h3 className="bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-[24px] font-bold tracking-[-0.02em] text-transparent">
              PT. Anak Muda Nusantara
            </h3>
            <p className="mt-4 max-w-120 text-[17px] leading-[1.8] text-slate-500">
              Digital agency yang membantu brand bertumbuh melalui strategy,
              creative execution, ads, dan web presence yang terukur.
            </p>
          </div>

          <div>
            <h4 className="text-[18px] font-semibold text-slate-950">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3 text-[16px] text-slate-500">
              <li>
                <a href="#home" className="transition hover:text-indigo-500">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-indigo-500">
                  Services
                </a>
              </li>
              <li>
                <a href="#pricing" className="transition hover:text-indigo-500">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#portfolio" className="transition hover:text-indigo-500">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#about" className="transition hover:text-indigo-500">
                  About
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[18px] font-semibold text-slate-950">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-[16px] text-slate-500">
              <li>WhatsApp: +62 852 3672 4068</li>
              <li>Email: hello@anakmudanusantara.com</li>
              <li>Indonesia</li>
            </ul>

            <a
              href="https://wa.me/6285236724068"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-11 items-center justify-center rounded-xl bg-slate-950 px-5 text-[15px] font-semibold text-white transition hover:opacity-90"
            >
              Chat WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-center text-[15px] text-slate-500">
          © 2026 PT. Anak Muda Nusantara. All rights reserved.
        </div>
      </div>
    </footer>
  )
}