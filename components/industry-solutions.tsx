import { BookOpen, Heart, Star, Rocket } from "lucide-react"

export function IndustrySolutions() {
  const industries = [
    {
      icon: BookOpen,
      title: "Education",
      description:
        "A comprehensive platform designed for startups to connect, collaborate, and thrive, no matter where they are located.",
      color: "text-purple-600",
    },
    {
      icon: Heart,
      title: "Healthcare",
      description:
        "A comprehensive platform designed for startups to connect, collaborate, and thrive, no matter where they are located.",
      color: "text-green-500",
    },
    {
      icon: Star,
      title: "Government",
      description:
        "A comprehensive platform designed for startups to connect, collaborate, and thrive, no matter where they are located.",
      color: "text-yellow-500",
    },
    {
      icon: Rocket,
      title: "Social Media",
      description:
        "A comprehensive platform designed for startups to connect, collaborate, and thrive, no matter where they are located.",
      color: "text-red-500",
    },
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Tailored Video solutions for{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-500 bg-clip-text text-transparent">
              Every Industry
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Whether it's healthcare, education, business, or beyond — power your platform with secure, scalable, and
            fully-branded video conferencing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {industries.map((industry, index) => {
            const IconComponent = industry.icon
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <IconComponent className={`w-6 h-6 ${industry.color}`} />
                  <h3 className="text-xl font-semibold text-gray-900">{industry.title}</h3>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">{industry.description}</p>
                <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">
                  View More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
