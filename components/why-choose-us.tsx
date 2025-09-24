import { CheckCircle, MessageCircle, Video } from "lucide-react"
import Image from "next/image"

export function WhyChooseUs() {
  const features = [
    {
      icon: CheckCircle,
      title: "Easy to use",
      description:
        "Our applications are designed with simplicity in mind. Whether you're a technical expert or a beginner, our intuitive user interface ensures you can navigate, manage, and host meetings effortlessly.",
      color: "text-red-500 bg-red-50",
    },
    {
      icon: MessageCircle,
      title: "Best customer support",
      description:
        "We're here when you need us. Our dedicated support team responds promptly to all queries and provides professional assistance with installation, customization, and consultation.",
      color: "text-purple-600 bg-purple-50",
    },
    {
      icon: Video,
      title: "High-Quality & Secure Video Meetings",
      description:
        "With support for up to 4K resolution and end-to-end encryption, your meetings stay crisp and secure.",
      color: "text-green-500 bg-green-50",
    },
  ]

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Us</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Enterprise-grade Cloud Telephony Solutions to manage business calls effectively by automating work
            operations through modernized features and advanced tech stack.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
       
          <div className="space-y-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <div key={index} className="flex gap-4">
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-pink-100 via-purple-50 to-green-100 rounded-2xl p-8 shadow-lg">
              <div className="relative bg-white rounded-xl overflow-hidden shadow-md">
              
                <div className="aspect-video bg-gradient-to-br from-purple-400 to-pink-300 relative">
                
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 bg-white rounded-full overflow-hidden shadow-lg">
                      <Image
                        src="/professional-woman-with-headset-smiling-in-video-c.jpg"
                        alt="Woman in video call"
                        width={200}
                        height={200}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                =
                  <div className="absolute top-4 left-4 bg-white rounded-full px-3 py-1 shadow-md">
                    <span className="text-sm font-semibold text-purple-600">WebRTC</span>
                  </div>

                  
                  <div className="absolute top-4 right-4 space-y-2">
                    <div className="w-16 h-12 bg-white rounded-lg shadow-md overflow-hidden">
                      <Image
                        src="/business-meeting-man.png"
                        alt="Participant 1"
                        width={64}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="w-16 h-12 bg-white rounded-lg shadow-md overflow-hidden">
                      <Image
                        src="/woman-in-professional-meeting.jpg"
                        alt="Participant 2"
                        width={64}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

            
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-3">
                    <button className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                        <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
                      </svg>
                    </button>
                    <button className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
                      </svg>
                    </button>
                    <button className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08c-.18-.17-.29-.42-.29-.7 0-.28.11-.53.29-.71C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.18.18.29.43.29.71 0 .28-.11.53-.29.7l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.1-.7-.28-.79-.73-1.68-1.36-2.66-1.85-.33-.16-.56-.51-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center shadow-lg">
                <Video className="w-8 h-8 text-white" />
              </div>

              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
