export function TrustedBy() {
  const companies = [
    { name: "Google", logo: "/google-logo.png" },
    { name: "TimeTracker", logo: "/timetracker-logo.jpg" },
    { name: "GitLab", logo: "/gitlab-logo.png" },
    { name: "Jira Software", logo: "/jira-software-logo.jpg" },
    { name: "Outlinvoice", logo: "/outlinvoice-logo.jpg" },
    { name: "Zoom", logo: "/zoom-logo.jpg" },
    { name: "OpenVPN", logo: "/openvpn-logo.jpg" },
    { name: "DigitalOcean", logo: "/digitalocean-logo.png" },
    { name: "AWS", logo: "/aws-logo.png" },
    { name: "Crisp", logo: "/crisp-logo.jpg" },
    { name: "Cloudflare", logo: "/cloudflare-logo.jpg" },
  ]

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-12 text-balance">
          Trusted by Global Leaders to Redefine Virtual Collaboration
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {companies.map((company, index) => (
            <div
              key={index}
              className="grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
            >
              <img
                src={company.logo || "/placeholder.svg"}
                alt={`${company.name} logo`}
                className="h-8 md:h-10 w-auto max-w-[120px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
