/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // Old comparison URLs from the previous site.
      { source: '/compare/servienza-vs-jobber', destination: '/compare/jobber', permanent: true },
      { source: '/compare/servienza-vs-housecall-pro', destination: '/compare/housecall-pro', permanent: true },
      { source: '/compare/servienza-vs-servicetitan', destination: '/pricing', permanent: true },
      { source: '/compare', destination: '/pricing', permanent: true },
      // The old site once rendered trade links as "/industries/<slug><Name>"; Google still has them.
      { source: '/industries/cleaning:rest([A-Z].*)', destination: '/industries/cleaning', permanent: true },
      { source: '/industries/electrical:rest([A-Z].*)', destination: '/industries/electrical', permanent: true },
      { source: '/industries/handyman:rest([A-Z].*)', destination: '/industries/handyman', permanent: true },
      { source: '/industries/home-beauty:rest([A-Z].*)', destination: '/industries/home-beauty', permanent: true },
      { source: '/industries/hvac:rest([A-Z].*)', destination: '/industries/hvac', permanent: true },
      { source: '/industries/landscaping:rest([A-Z].*)', destination: '/industries/landscaping', permanent: true },
      { source: '/industries/painting:rest([A-Z].*)', destination: '/industries/painting', permanent: true },
      { source: '/industries/pest-control:rest([A-Z].*)', destination: '/industries/pest-control', permanent: true },
      { source: '/industries/pet-grooming:rest([A-Z].*)', destination: '/industries/pet-grooming', permanent: true },
      { source: '/industries/plumbing:rest([A-Z].*)', destination: '/industries/plumbing', permanent: true },
      { source: '/industries/pool-service:rest([A-Z].*)', destination: '/industries/pool-service', permanent: true },
    ]
  },
}
module.exports = nextConfig
