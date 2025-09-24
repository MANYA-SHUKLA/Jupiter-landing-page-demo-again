import { Button } from "@/components/ui/button"

export function FeatureSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Effortless Communication with{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-teal-500 bg-clip-text text-transparent">
              Ready-to-Use WebRTC
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            JupiterMeet offers secure, branded video conferencing with real-time collaboration—perfect for smooth,
            reliable communication across teams and clients.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Feature Card */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h6l2 2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-purple-600">JupiterMeet</span>
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Your Own Video <span className="text-purple-600">Meeting Platform</span>
            </h3>

            <p className="text-gray-600 mb-6 leading-relaxed">
              JupiterMeet is a self-hosted, white-label video conferencing tool for up to 8 users, offering low-latency,
              secure, and brandable meetings.
            </p>

            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg font-medium">
              Learn More
            </Button>
          </div>

          {/* Right Side - Video Call Mockup */}
          <div className="relative">
            <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
              {/* Header Bar */}
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-white/20 rounded flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 6a2 2 0 012-2h6l2 2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                    </svg>
                  </div>
                  <span className="text-white font-medium text-sm">JupiterMeet</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-white/80 text-xs">AI</span>
                  <div className="w-4 h-4 bg-white/20 rounded"></div>
                </div>
              </div>

              {/* Video Grid */}
              <div className="p-4 bg-gray-50">
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {/* Generate 9 video participant placeholders */}
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div
                      key={i}
                      className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 opacity-50"></div>
                      <div className="absolute bottom-2 left-2 w-6 h-6 bg-white rounded-full border-2 border-gray-300"></div>
                    </div>
                  ))}
                </div>

                {/* Control Bar */}
                <div className="flex justify-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 6a2 2 0 012-2h6l2 2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                    </svg>
                  </div>
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
