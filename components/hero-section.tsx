import { Button } from "@/components/ui/button"
import { Calendar, Phone } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative py-20 px-4 grid-bg">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
          Your World, Connected{" "}
          <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-teal-500 bg-clip-text text-transparent">
            Securely & Seamlessly
          </span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
          Empower human connections with Jupiter Software's self-hosted, WebRTC-powered video conferencing solutions.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" variant="outline" className="flex items-center gap-2 bg-transparent">
            <Calendar className="h-4 w-4" />
            Book a demo
          </Button>
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 flex items-center gap-2"
          >
            <Phone className="h-4 w-4" />
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  )
}
