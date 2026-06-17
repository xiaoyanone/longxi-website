import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function InfrastructurePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative w-full min-h-[80vh] flex items-center pt-24 pb-32 bg-grid-pattern">
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-transparent" />
          <div className="relative z-10 w-full px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter">
            <div className="md:col-span-8 flex flex-col justify-center space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-low border border-outline-variant rounded-sm max-w-max">
                <span className="w-2 h-2 rounded-full bg-secondary pulse" />
                <span className="font-label-mono text-label-mono text-secondary uppercase tracking-wider">
                  System Active
                </span>
              </div>
              <h1 className="font-headline-xl text-headline-xl text-primary max-w-4xl">
                Infrastructure Solutions <br />
                <span className="text-surface-tint">
                  Merging Industrial Precision with Real-time Geospatial Monitoring.
                </span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
                Protecting global lifelines. We provide high-strength flexible conduit solutions
                for pipelines, water networks, and transport systems, integrated with advanced
                GIS to ensure unparalleled resilience and operational clarity.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button className="bg-primary-container text-on-primary px-8 py-3 rounded font-label-mono text-label-mono uppercase tracking-wide hover:opacity-90 transition-opacity">
                  Explore Solutions
                </button>
                <button className="border border-secondary text-secondary px-8 py-3 rounded font-label-mono text-label-mono uppercase tracking-wide hover:bg-surface-container-low transition-colors">
                  Technical Documentation
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Core Sectors Bento Grid */}
        <section className="py-24 bg-surface-container-low border-t border-outline-variant">
          <div className="w-full px-margin-desktop max-w-container-max mx-auto">
            <div className="mb-16">
              <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
                Core Sectors
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
                Integrated systems specifically designed for demanding heavy industrial and
                municipal environments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter auto-rows-[300px]">
              {/* Energy & Pipelines */}
              <div className="md:col-span-8 relative bg-surface border border-outline-variant overflow-hidden group hover:border-primary transition-colors duration-300">
                <div className="absolute inset-0 bg-grid-pattern opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
                <div className="relative z-10 p-8 h-full flex flex-col justify-end bg-gradient-to-t from-surface to-transparent">
                  <span className="material-symbols-outlined text-4xl text-primary mb-2">
                    timeline
                  </span>
                  <h3 className="font-headline-md text-headline-md text-primary mb-2">
                    Energy &amp; Pipelines
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Monitoring and protection of high-pressure delivery systems. Real-time flow
                    and integrity data.
                  </p>
                </div>
              </div>

              {/* Urban Water */}
              <div className="md:col-span-4 relative bg-surface border border-outline-variant overflow-hidden group hover:border-secondary transition-colors duration-300">
                <div className="absolute inset-0 bg-grid-pattern opacity-20" />
                <div className="relative z-10 p-8 h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="material-symbols-outlined text-3xl text-secondary">
                      water_drop
                    </span>
                    <span className="px-2 py-1 bg-secondary-container text-on-secondary-container font-label-mono text-[12px] rounded-sm">
                      GIS Enabled
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline-md text-headline-md text-primary mb-2">
                      Urban Water Management
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Smart water grid pipelines and efficient drainage systems to reduce loss
                      and optimize distribution.
                    </p>
                  </div>
                </div>
              </div>

              {/* Transport Infrastructure */}
              <div className="md:col-span-12 relative bg-surface border border-outline-variant overflow-hidden group hover:border-primary transition-colors duration-300 bg-grid-pattern">
                <div className="relative z-10 p-8 h-full w-full md:w-1/2 flex flex-col justify-center">
                  <span className="material-symbols-outlined text-4xl text-primary mb-4">
                    commute
                  </span>
                  <h3 className="font-headline-md text-headline-md text-primary mb-2">
                    Transport Infrastructure
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                    Structural drainage and high-stress fluid management systems for tunnels,
                    bridges, and transport hubs. Ensuring stability under extreme loading.
                  </p>
                  <a
                    className="inline-flex items-center gap-2 font-label-mono text-label-mono text-primary hover:text-secondary transition-colors"
                    href="#"
                  >
                    View Case Studies{" "}
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
