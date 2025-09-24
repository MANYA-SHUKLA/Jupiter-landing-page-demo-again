export function DataOwnershipSection() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Own Your Meetings. <span className="text-blue-600">Own Your Data.</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Secure, self-hosted video conferencing for complete data control.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Features */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-blue-600 mb-4">Make It Yours</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Make It Yours means full control and complete branding. With Jupiter Software, you can customize the
                logo, colors, name, and domain—making the video platform truly your own.
              </p>

              {/* Feature Tags */}
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                  Custom Branding
                </span>
                <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                  Brand Colors
                </span>
                <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">Own Domain</span>
              </div>
            </div>

            {/* Additional Features */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <span className="text-gray-500 font-medium">Self Hosted</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <span className="text-gray-500 font-medium">Total Control</span>
              </div>
            </div>
          </div>

          {/* Right Side - Dashboard Mockup */}
          <div className="relative">
            <div className="bg-gradient-to-br from-purple-600 via-blue-600 to-teal-500 rounded-xl shadow-2xl overflow-hidden">
              {/* Browser Header */}
              <div className="bg-white/10 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>
                <div className="flex-1 bg-white/20 rounded-full px-3 py-1 ml-4">
                  <span className="text-white/80 text-xs">Your logo here</span>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-6 space-y-6">
                {/* Customization Panel */}
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                    <span className="text-white font-medium text-sm">Create Meeting</span>
                  </div>
                </div>

                {/* Meeting Interface Preview */}
                <div className="bg-white rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gray-200 rounded"></div>
                      <span className="text-gray-600 text-sm">Search</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded">Start</button>
                      <button className="px-3 py-1 bg-gray-200 text-gray-600 text-xs rounded">Copy link</button>
                    </div>
                  </div>

                  {/* Meeting Details */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Meeting ID:</span>
                      <span className="text-gray-700">JHPmwsf</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Password:</span>
                      <span className="text-gray-700">12345678</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Date:</span>
                      <span className="text-gray-700">20-12-2024</span>
                    </div>
                  </div>
                </div>

                {/* Analytics */}
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">25%</span>
                      </div>
                      <span className="text-white/80 text-sm">Primary</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-teal-400 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">75%</span>
                      </div>
                      <span className="text-white/80 text-sm">Secondary</span>
                    </div>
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
