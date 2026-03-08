// export default function About() {
//   const values = [
//     "Strategic thinking",
//     "Creative execution",
//     "Measurable optimization",
//     "Professional collaboration",
//   ]

//   return (
//     <section id="about" className="w-full bg-white">
//       <div className="mx-auto max-w-360 px-5 py-14 md:px-12 md:py-18">
//         <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
//           <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 p-8 md:p-10">
//             <div className="flex h-full min-h-80 flex-col justify-between rounded-[22px] bg-white/70 p-8 backdrop-blur-sm">
//               <div>
//                 <p className="mb-4 text-[14px] font-semibold uppercase tracking-[0.18em] text-indigo-600">
//                   PT. Anak Muda Nusantara
//                 </p>

//                 <h3 className="bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-[38px] font-bold tracking-[-0.03em] text-transparent md:text-[52px]">
//                   Smart Digital
//                   <br />
//                   Growth Partner
//                 </h3>
//               </div>

//               <p className="mt-8 max-w-110 text-[18px] leading-[1.8] text-slate-600">
//                 Strategy, creative execution, and optimization designed to help
//                 brands grow with confidence.
//               </p>
//             </div>
//           </div>

//           <div>
//             <p className="mb-4 text-[14px] font-semibold uppercase tracking-[0.18em] text-indigo-600">
//               About PT. Anak Muda Nusantara
//             </p>

//             <h2 className="mb-6 text-[36px] font-bold tracking-[-0.03em] text-slate-950 md:text-[52px]">
//               Partner Digital untuk Brand yang Ingin Bertumbuh Lebih Cerdas
//             </h2>

//             <p className="mb-5 text-[19px] leading-[1.9] text-slate-600">
//               PT. Anak Muda Nusantara hadir sebagai digital growth partner untuk
//               membantu brand berkembang melalui strategi, kreativitas, dan
//               eksekusi yang terukur.
//             </p>

//             <p className="mb-8 text-[19px] leading-[1.9] text-slate-600">
//               Kami menggabungkan pendekatan strategis, proses kerja yang efisien,
//               dan standar eksekusi profesional untuk menghadirkan solusi digital
//               yang relevan, scalable, dan berdampak nyata bagi pertumbuhan bisnis.
//             </p>

//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               {values.map((value) => (
//                 <div
//                   key={value}
//                   className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-[17px] font-medium text-slate-800"
//                 >
//                   {value}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }

"use client"

import { motion } from "framer-motion"

export default function About() {
  const values = [
    "Strategic thinking",
    "Creative execution",
    "Measurable optimization",
    "Professional collaboration",
  ]

  return (
    <section id="about" className="w-full bg-white">
      <div className="mx-auto max-w-360 px-5 py-14 md:px-12 md:py-18">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 p-8 md:p-10">
            <div className="flex h-full min-h-80 flex-col justify-between rounded-[22px] bg-white/70 p-8 backdrop-blur-sm">
              <div>
                <p className="mb-4 text-[14px] font-semibold uppercase tracking-[0.18em] text-indigo-600">
                  PT. Anak Muda Nusantara
                </p>

                <h3 className="bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-[38px] font-bold tracking-[-0.03em] text-transparent md:text-[52px]">
                  Smart Digital
                  <br />
                  Growth Partner
                </h3>
              </div>

              <p className="mt-8 max-w-110 text-[18px] leading-[1.8] text-slate-600">
                Strategy, creative execution, and optimization designed to help
                brands grow with confidence.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-4 text-[14px] font-semibold uppercase tracking-[0.18em] text-indigo-600">
              About PT. Anak Muda Nusantara
            </p>

            <h2 className="mb-6 text-[36px] font-bold tracking-[-0.03em] text-slate-950 md:text-[52px]">
              Partner Digital untuk Brand yang Ingin Bertumbuh Lebih Cerdas
            </h2>

            <p className="mb-5 text-[19px] leading-[1.9] text-slate-600">
              PT. Anak Muda Nusantara hadir sebagai digital growth partner untuk
              membantu brand berkembang melalui strategi, kreativitas, dan
              eksekusi yang terukur.
            </p>

            <p className="mb-8 text-[19px] leading-[1.9] text-slate-600">
              Kami menggabungkan pendekatan strategis, proses kerja yang efisien,
              dan standar eksekusi profesional untuk menghadirkan solusi digital
              yang relevan, scalable, dan berdampak nyata bagi pertumbuhan bisnis.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {values.map((value, index) => (
                <AnimatedValueBadge
                  key={value}
                  label={value}
                  delay={0.2 + index * 0.15}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function AnimatedValueBadge({
  label,
  delay,
}: {
  label: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.45, delay }}
      className="relative overflow-hidden rounded-2xl border border-indigo-200 bg-white px-5 py-4"
    >
      {/* animated fill */}
      <motion.div
        initial={{ width: "0%" }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{
          duration: 1,
          delay: delay + 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-y-0 left-0 z-0 bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500"
      />

      {/* text */}
      <span className="relative z-10 text-[17px] font-semibold text-white">
        {label}
      </span>
    </motion.div>
  )
}