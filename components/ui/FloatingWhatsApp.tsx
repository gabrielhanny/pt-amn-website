import { MessageCircle } from "lucide-react"

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/6285236724068"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp"
      className="fixed right-6 bottom-6 z-50 inline-flex h-15 w-15 items-center justify-center rounded-full bg-green-500 text-white shadow-[0_12px_30px_rgba(34,197,94,0.35)] transition hover:scale-105 hover:bg-green-600"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}