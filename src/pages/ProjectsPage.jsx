import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-16">
        {/* Header */}
        <header className="mb-12 border-l-4 border-primary pl-6">
          <h1 className="font-headline-xl text-headline-xl text-primary mb-4">
            Solutions &amp; Case Studies
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
            Explore how Longxi Hose Limited applies advanced geospatial intelligence and robust
            industrial engineering to solve complex infrastructure challenges globally.
          </p>
        </header>

        {/* Projects Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Project 1: Smart City */}
          <article className="md:col-span-12 lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded group hover:border-primary transition-colors overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/2 h-64 md:h-auto bg-surface-container-low relative overflow-hidden grid-bg">
              <img
                alt="Smart city night aerial view"
                className="object-cover w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-700"
                src="/project-smart-city.jpg"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest/80 to-transparent md:hidden" />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-primary-container text-on-primary px-2 py-1 rounded font-label-mono text-label-mono text-xs">
                  SYS-ACTV
                </span>
                <span className="bg-secondary text-on-secondary px-2 py-1 rounded font-label-mono text-label-mono text-xs flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse" />
                  LIVE
                </span>
              </div>
            </div>
            <div className="p-8 md:w-1/2 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-secondary">location_city</span>
                  <span className="font-label-mono text-label-mono text-secondary uppercase tracking-wider">
                    Urban Development
                  </span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
                  Smart City Infrastructure Planning
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                  Integration of high-capacity industrial fluid transport systems with real-time
                  municipal GIS data to optimize water distribution networks across a 500sq km
                  metropolitan zone.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6 border-t border-outline-variant pt-4">
                  <div>
                    <p className="font-label-mono text-label-mono text-outline mb-1 text-xs uppercase">
                      Efficiency Gain
                    </p>
                    <p className="font-headline-md text-headline-md text-primary">+24.5%</p>
                  </div>
                  <div>
                    <p className="font-label-mono text-label-mono text-outline mb-1 text-xs uppercase">
                      Data Nodes
                    </p>
                    <p className="font-headline-md text-headline-md text-primary">12,400</p>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Project 2: Pipeline Integrity */}
          <article className="md:col-span-6 lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded group hover:border-primary transition-colors overflow-hidden flex flex-col">
            <div className="h-48 bg-surface-container-high relative border-b border-outline-variant grid-bg">
              <img
                alt="Industrial pipeline through desert"
                className="object-cover w-full h-full opacity-60"
                src="/project-pipeline.jpg"
              />
              <div className="absolute bottom-4 right-4 bg-surface-container-lowest p-2 rounded border border-outline-variant shadow-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-outline">sensors</span>
                <span className="font-label-mono text-label-mono text-on-surface text-xs">
                  Sensors Active
                </span>
              </div>
            </div>
            <div className="p-6 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined text-primary-container">oil_barrel</span>
                  <span className="font-label-mono text-label-mono text-primary-container uppercase tracking-wider text-xs">
                    Energy Sector
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary mb-3">
                  Pipeline Integrity Management
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-4 text-sm">
                  Deployment of continuous sensor-equipped hoses across aggressive terrain, mapped
                  with sub-meter accuracy using satellite remote sensing to predict structural stress
                  points.
                </p>
              </div>
              <div className="flex justify-between items-center mt-4">
                <span className="bg-surface-variant text-on-surface-variant px-2 py-1 rounded font-label-mono text-label-mono text-xs">
                  Case Study #402
                </span>
              </div>
            </div>
          </article>

          {/* Project 3: Environmental Monitoring */}
          <article className="md:col-span-6 lg:col-span-12 bg-surface-container-lowest border border-outline-variant rounded group hover:border-secondary transition-colors overflow-hidden flex flex-col md:flex-row items-center">
            <div className="p-6 md:w-2/3">
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-secondary">eco</span>
                <span className="font-label-mono text-label-mono text-secondary uppercase tracking-wider text-xs">
                  Ecology
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary mb-2">
                Coastal Environmental Monitoring
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                Utilizing marine-grade flexible infrastructure combined with geospatial tracking to
                monitor changing coastal topologies and manage industrial run-off mitigating
                ecological impact.
              </p>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-outline">map</span>
                  <span className="font-label-mono text-label-mono text-on-surface-variant text-sm">
                    Topological Mapping
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-outline">water_drop</span>
                  <span className="font-label-mono text-label-mono text-on-surface-variant text-sm">
                    Fluid Dynamics
                  </span>
                </div>
              </div>
            </div>
            <div className="md:w-1/3 h-48 md:h-full w-full bg-surface-container-high border-t md:border-t-0 md:border-l border-outline-variant grid-bg relative p-4 flex items-center justify-center">
              <div className="w-full h-full border border-primary/20 rounded flex flex-col justify-end gap-1 p-2">
                <div className="w-full h-[20%] bg-primary-fixed-dim/40 rounded-sm" />
                <div className="w-full h-[45%] bg-primary-fixed-dim/60 rounded-sm" />
                <div className="w-full h-[80%] bg-secondary/80 rounded-sm relative">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-surface text-on-surface border border-outline-variant text-[10px] px-1 font-label-mono rounded shadow-sm">
                    Q3 Peak
                  </div>
                </div>
                <div className="w-full h-[30%] bg-primary-fixed-dim/40 rounded-sm" />
              </div>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
