"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-gradient-to-br from-purple-600 to-blue-600">
            <span className="text-sm font-bold text-white">J</span>
          </div>
          <span className="text-xl font-semibold">Jupiter</span>
          <span className="text-sm text-muted-foreground">software</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          <div className="flex items-center space-x-1 cursor-pointer hover:text-primary">
            <span>Products</span>
            <ChevronDown className="h-4 w-4" />
          </div>
          <div className="flex items-center space-x-1 cursor-pointer hover:text-primary">
            <span>Solutions</span>
            <ChevronDown className="h-4 w-4" />
          </div>
          <div className="flex items-center space-x-1 cursor-pointer hover:text-primary">
            <span>Company</span>
            <ChevronDown className="h-4 w-4" />
          </div>
          <span className="cursor-pointer hover:text-primary">Pricing</span>
          <div className="flex items-center space-x-1 cursor-pointer hover:text-primary">
            <span>Resources</span>
            <ChevronDown className="h-4 w-4" />
          </div>
          <span className="cursor-pointer hover:text-primary">Help Center</span>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center space-x-3">
          <Button variant="ghost" className="hidden md:inline-flex">
            Login
          </Button>
          <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
            Request a demo
          </Button>
        </div>
      </div>
    </nav>
  )
}
