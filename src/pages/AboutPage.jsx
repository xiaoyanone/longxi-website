import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-24 space-y-24">
        {/* Header */}
        <section className="max-w-4xl">
          <div className="inline-flex items-center space-x-2 bg-surface-container-low border border-outline-variant rounded-DEFAULT px-3 py-1 mb-6">
            <span className="material-symbols-outlined text-[16px] text-primary">corporate_fare</span>
            <span className="font-label-mono text-label-mono text-on-surface-variant uppercase tracking-wider">
              About Us
            </span>
          </div>
          <h1 className="font-headline-xl text-headline-xl md:text-[56px] md:leading-[64px] text-on-surface font-bold mb-6">
            Precision Engineering &amp; Geospatial Intelligence.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Longxi Hose Ltd bridges the gap between rugged industrial manufacturing and advanced
            data infrastructure. We engineer solutions that withstand extreme environments while
            seamlessly integrating into modern global tracking networks.
          </p>
        </section>

        {/* Bento Grid: History, Mission, Vision */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* History Card */}
          <div className="md:col-span-8 bg-surface border border-outline-variant rounded-lg overflow-hidden flex flex-col">
            <div className="h-12 border-b border-outline-variant bg-grid-pattern px-6 flex items-center">
              <span className="font-label-mono text-label-mono text-on-surface-variant">
                SYS_LOG: HISTORY
              </span>
            </div>
            <div className="p-8 flex-grow flex flex-col md:flex-row gap-8 items-start">
              <div className="w-full md:w-1/3 aspect-square bg-surface-container-highest border border-outline-variant relative">
                <img
                  alt="Industrial engineering"
                  className="w-full h-full object-cover grayscale opacity-80"
                  src="/about-legacy.jpg"
                />
              </div>
              <div className="w-full md:w-2/3">
                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
                  Our Legacy
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                  Established with a focus on unyielding durability, Longxi Hose Ltd began as a
                  primary supplier for high-stress infrastructure projects. Over decades, we
                  realized that raw material strength must be paired with operational
                  intelligence.
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Today, we don&apos;t just manufacture industrial hoses; we produce critical
                  logistical arteries mapped and monitored via our proprietary GIS intelligence
                  division, ensuring total asset visibility for our global partners.
                </p>
              </div>
            </div>
          </div>

          {/* Mission/Vision Column */}
          <div className="md:col-span-4 flex flex-col gap-gutter">
            {/* Mission */}
            <div className="bg-primary-container text-on-primary-container border border-outline-variant rounded-lg p-8 flex-grow flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-grid-pattern opacity-10" />
              <div className="relative z-10">
                <span className="material-symbols-outlined text-secondary-fixed text-4xl mb-4">
                  public
                </span>
                <h3 className="font-headline-md text-headline-md text-on-primary mb-2">
                  Mission
                </h3>
                <p className="font-body-md text-body-md text-primary-fixed-dim">
                  To engineer the world&apos;s most resilient industrial conduit systems,
                  empowering global logistics with unbreakable physical connections and
                  transparent digital oversight.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="bg-surface border border-outline-variant rounded-lg p-8 flex-grow flex flex-col justify-center">
              <span className="material-symbols-outlined text-primary text-4xl mb-4">
                visibility
              </span>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">
                Vision
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                A fully integrated industrial ecosystem where every physical asset is accurately
                mapped, endlessly durable, and continuously tracked across the globe.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
