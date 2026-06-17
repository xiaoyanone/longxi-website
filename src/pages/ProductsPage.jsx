import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const GIS_SERVICES = [
  {
    icon: "satellite_alt",
    title: "Drone Surveying",
    description:
      "High-resolution LiDAR and photogrammetry for accurate topographical data acquisition over large industrial sites.",
    features: ["cm-level accuracy", "3D Point Clouds"],
  },
  {
    icon: "map",
    title: "Digital Twin Mapping",
    description:
      "Create dynamic, real-time virtual replicas of your physical assets to optimize maintenance and performance.",
    features: ["Asset Lifecycle Tracking", "Predictive Analytics"],
  },
  {
    icon: "analytics",
    title: "Spatial Data Analysis",
    description:
      "Transform complex spatial data into actionable intelligence for infrastructure planning and risk assessment.",
    features: ["Route Optimization", "Environmental Impact"],
  },
];

const SPEC_TABLE = [
  { material: "Nitrile (NBR)", application: "Oil & Gas Transfer", temp: "100", abrasion: "High", chemical: "Excellent (Petroleum)" },
  { material: "UHMWPE", application: "Chemical Processing", temp: "90", abrasion: "Excellent", chemical: "Superior (Acids/Bases)" },
  { material: "EPDM", application: "Steam & Hot Water", temp: "150", abrasion: "Medium", chemical: "Good (Non-oil)" },
  { material: "Polyurethane (PU)", application: "Abrasive Material Handling", temp: "80", abrasion: "Superior", chemical: "Fair" },
];

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        {/* Header */}
        <header className="mb-16 border-b border-outline-variant pb-8 topo-bg relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <h1 className="font-headline-xl text-headline-xl text-primary mb-6">Products &amp; Services</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
              Precision engineering meets geospatial intelligence. Explore our comprehensive suite of
              industrial hose solutions and advanced GIS services designed for complex infrastructural challenges.
            </p>
          </div>
        </header>

        {/* Industrial Hose Solutions */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-headline-lg text-headline-lg text-primary">Industrial Hose Solutions</h2>
            <a className="text-secondary font-label-mono text-label-mono hover:underline flex items-center" href="#">
              View all <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter auto-rows-[300px]">
            {/* Main Featured Product */}
            <div className="md:col-span-8 row-span-2 bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden group relative flex flex-col">
              <div className="h-64 w-full bg-surface-container-low relative">
                <img
                  alt="Industrial Oil Rig Hose"
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500"
                  src="/product-oil-rig.jpg"
                />
                <div className="absolute top-4 left-4 bg-secondary text-on-secondary font-label-mono text-label-mono px-2 py-1 rounded-sm">
                  Oil &amp; Gas
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between grid-bg">
                <div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-2">
                    Titan-X High Pressure Drilling Hose
                  </h3>
                  <p className="text-on-surface-variant font-body-md text-body-md mb-4">
                    Engineered for extreme offshore conditions. API 7K certified with a burst pressure of 15,000 PSI.
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className="border border-outline-variant text-on-primary-fixed-variant px-3 py-1 text-label-mono font-label-mono rounded-sm">
                    ID: 2&quot; - 6&quot;
                  </span>
                  <span className="border border-outline-variant text-on-primary-fixed-variant px-3 py-1 text-label-mono font-label-mono rounded-sm">
                    Temp: -20&deg;C to +121&deg;C
                  </span>
                </div>
              </div>
            </div>

            {/* ChemSafe */}
            <div className="md:col-span-4 row-span-1 bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between hover:border-primary transition-colors">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-headline-md text-headline-md text-primary">ChemSafe Transfer</h3>
                  <span className="bg-primary text-on-primary font-label-mono text-[10px] px-2 py-1 rounded-sm">
                    Manufacturing
                  </span>
                </div>
                <p className="text-on-surface-variant font-body-md text-body-md text-sm">
                  UHMWPE lined chemical transfer hose for highly corrosive industrial applications.
                </p>
              </div>
              <div className="mt-4 flex justify-between items-center border-t border-outline-variant pt-4">
                <span className="font-label-mono text-label-mono text-outline">EN 12115</span>
                <span className="material-symbols-outlined text-outline-variant">science</span>
              </div>
            </div>

            {/* AeroDuct */}
            <div className="md:col-span-4 row-span-1 bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between hover:border-primary transition-colors">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-headline-md text-headline-md text-primary">AeroDuct Flex</h3>
                  <span className="bg-tertiary-container text-on-tertiary-container font-label-mono text-[10px] px-2 py-1 rounded-sm">
                    Infrastructure
                  </span>
                </div>
                <p className="text-on-surface-variant font-body-md text-body-md text-sm">
                  Lightweight, abrasion-resistant polyurethane ducting for material handling and ventilation.
                </p>
              </div>
              <div className="mt-4 flex justify-between items-center border-t border-outline-variant pt-4">
                <span className="font-label-mono text-label-mono text-outline">ISO 9001</span>
                <span className="material-symbols-outlined text-outline-variant">air</span>
              </div>
            </div>
          </div>
        </section>

        {/* GIS Services */}
        <section className="mb-24">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-8 border-b border-outline-variant pb-2">
            Geospatial Intelligence (GIS)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {GIS_SERVICES.map((service) => (
              <div
                key={service.title}
                className="bg-surface border border-outline-variant rounded-lg p-6 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <span className="material-symbols-outlined text-6xl">{service.icon}</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary mb-3">{service.title}</h3>
                <p className="text-on-surface-variant font-body-md text-body-md mb-6">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-secondary text-sm">check</span>
                      {feat}
                    </li>
                  ))}
                </ul>
                <a className="text-primary font-label-mono text-label-mono hover:underline flex items-center mt-auto" href="#">
                  Learn more <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Spec Comparison Table */}
        <section className="mb-12">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-6">
            Material Specification Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-surface-container-high border-b-2 border-primary">
                  <th className="p-4 font-label-mono text-label-mono text-on-surface font-bold">Material Core</th>
                  <th className="p-4 font-label-mono text-label-mono text-on-surface font-bold">Primary Application</th>
                  <th className="p-4 font-label-mono text-label-mono text-on-surface font-bold">Max Temp (&deg;C)</th>
                  <th className="p-4 font-label-mono text-label-mono text-on-surface font-bold">Abrasion Resistance</th>
                  <th className="p-4 font-label-mono text-label-mono text-on-surface font-bold">Chemical Compatibility</th>
                </tr>
              </thead>
              <tbody className="font-body-md text-body-md text-on-surface-variant divide-y divide-outline-variant border-b border-outline-variant">
                {SPEC_TABLE.map((row) => (
                  <tr key={row.material} className="hover:bg-surface-container-low transition-colors">
                    <td className="p-4 font-medium text-primary">{row.material}</td>
                    <td className="p-4">{row.application}</td>
                    <td className="p-4">{row.temp}</td>
                    <td className="p-4">{row.abrasion}</td>
                    <td className="p-4">{row.chemical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
