import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  Search,
  Plus,
  Play,
  Copy,
  ExternalLink,
  Users,
  Mic,
  MicOff,
  Phone,
  MoreHorizontal,
  Settings,
  Crown,
  Globe,
} from "lucide-react"

export function ProductPreview() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <Card className="max-w-7xl mx-auto rounded-xl shadow-2xl overflow-hidden bg-white">
          
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white/20 rounded flex items-center justify-center">
                  <span className="text-xs font-bold">J</span>
                </div>
                <span className="font-semibold">JupiterMeet</span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1">
                <Settings className="h-4 w-4" />
                Dashboard
              </span>
              <span className="flex items-center gap-1">
                <Globe className="h-4 w-4" />
                Pricing
              </span>
              <span className="flex items-center gap-1">
                <Globe className="h-4 w-4" />
                English
              </span>
              <Badge className="bg-orange-500 hover:bg-orange-600">
                <Crown className="h-3 w-3 mr-1" />
                Upgrade
              </Badge>
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold">JD</span>
              </div>
            </div>
          </div>

          <div className="flex h-[600px]">
            
            <div className="w-80 border-r bg-gray-50 p-6">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">My Meetings</h2>
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                    <Plus className="h-4 w-4 mr-1" />
                    Create Meeting
                  </Button>
                </div>

                <div className="flex gap-2 mb-4">
                  <Button size="sm" variant="outline">
                    Instant Meeting
                  </Button>
                  <Button size="sm" variant="outline">
                    <Play className="h-4 w-4 mr-1" />
                    Start
                  </Button>
                  <Button size="sm" variant="outline">
                    <Copy className="h-4 w-4 mr-1" />
                    Copy link
                  </Button>
                </div>

                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search"
                    className="w-full pl-10 pr-4 py-2 border rounded-md text-sm"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-3 border-l-4 border-purple-600 bg-white rounded">
                  <h3 className="font-medium">Meeting Name</h3>
                  <p className="text-sm text-gray-600">Lorem ipsum is simply dummy text of the printing</p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                    <Calendar className="h-3 w-3" />
                    <span>Meeting ID: HF768838</span>
                    <span>April 27, 2024</span>
                  </div>
                </div>

                <div className="p-3 border-l-4 border-purple-600 bg-white rounded">
                  <h3 className="font-medium">Meeting Name</h3>
                  <p className="text-sm text-gray-600">Lorem ipsum</p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                    <Calendar className="h-3 w-3" />
                    <span>April 27, 2024</span>
                    <span>April 27, 2024</span>
                  </div>
                </div>

                <div className="p-3 border-l-4 border-purple-600 bg-white rounded">
                  <h3 className="font-medium">Meeting Name</h3>
                  <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                    <Calendar className="h-3 w-3" />
                    <span>April 27, 2024</span>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="font-medium mb-3">Participants</h3>
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search for people"
                    className="w-full pl-10 pr-4 py-2 border rounded-md text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                      K
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Karen Smith (You)</p>
                      <p className="text-xs text-gray-500">Meeting Host</p>
                    </div>
                    <MoreHorizontal className="h-4 w-4 text-gray-400" />
                  </div>

                  <div className="flex items-center gap-3 p-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                      EK
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Erin Kirkpatrick long...</p>
                      <p className="text-xs text-gray-500">Participant</p>
                    </div>
                    <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white">1</span>
                    </div>
                    <MoreHorizontal className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>

          
            <div className="flex-1 p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Estudio Abert</h2>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Meeting ID:</span>
                    <span className="ml-2 font-medium">123456789</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Organizer:</span>
                    <span className="ml-2 font-medium">JDRoberts</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Password:</span>
                    <span className="ml-2 font-medium">123456789</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Date:</span>
                    <span className="ml-2 font-medium">20-12-2024</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Time:</span>
                    <span className="ml-2 font-medium">11:57 AM</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Time zone:</span>
                    <span className="ml-2 font-medium">Mountain Standard Time (Mexico) (MDT)</span>
                  </div>
                </div>

                <div className="mt-4">
                  <span className="text-gray-600">Description:</span>
                  <p className="mt-1">
                    Lorem ipsum is simply dummy industry. <span className="text-blue-600 cursor-pointer">See More</span>
                  </p>
                </div>

                <div className="mt-4">
                  <span className="text-gray-600">Add to:</span>
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="outline" className="text-blue-600 bg-transparent">
                      Google Calendar
                    </Button>
                    <Button size="sm" variant="outline" className="text-blue-600 bg-transparent">
                      Microsoft Outlook
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <Play className="h-4 w-4 mr-2" />
                  Start
                </Button>
                <Button variant="outline">
                  <Copy className="h-4 w-4 mr-2" />
                  Copy link
                </Button>
                <Button variant="outline">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Embed
                </Button>
              </div>

              <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-2">Join link</div>
                <div className="text-sm text-gray-500">Mountain Standard Time (Mexico) (MDT)</div>
                <div className="text-sm text-gray-500 mt-2">Lorem ipsum is simply dummy industry. See More</div>
              </div>
            </div>

           
            <div className="w-80 border-l p-6">
              <div className="bg-gray-900 rounded-lg overflow-hidden h-full relative">
                <img src="/video-call-interface-with-happy-participants.jpg" alt="Video call preview" className="w-full h-64 object-cover" />

                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 rounded-full w-10 h-10 p-0">
                    <Mic className="h-4 w-4" />
                  </Button>
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700 rounded-full w-10 h-10 p-0">
                    <MicOff className="h-4 w-4" />
                  </Button>
                  <Button size="sm" className="bg-red-600 hover:bg-red-700 rounded-full w-10 h-10 p-0">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700 rounded-full w-10 h-10 p-0">
                    <Users className="h-4 w-4" />
                  </Button>
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700 rounded-full w-10 h-10 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
