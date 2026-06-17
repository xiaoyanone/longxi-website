export default function CoreExpertise() {
  return (
    <section className="py-24 bg-surface px-margin-mobile md:px-margin-desktop border-b border-outline-variant">
      <div className="max-w-container-max mx-auto">
        <div className="mb-12">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
            Core Expertise
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            Integrating heavy industrial manufacturing with precise data tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* GIS Card (Large) */}
          <div className="md:col-span-2 bg-surface-container-lowest border border-outline-variant p-8 relative overflow-hidden group hover:border-primary transition-colors">
            <div className="grid-bg absolute inset-0 opacity-50 z-0" />
            <div className="relative z-10 flex flex-col h-full justify-between min-h-[320px]">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 bg-primary-container flex items-center justify-center text-on-primary">
                  <span className="material-symbols-outlined text-[24px]">satellite_alt</span>
                </div>
                <span className="font-label-mono text-[12px] px-2 py-1 bg-surface-container-high border border-outline-variant">
                  SYS_ONLINE
                </span>
              </div>
              <div className="mt-16">
                <h3 className="font-headline-md text-headline-md text-primary mb-3">
                  Geospatial Intelligence (GIS)
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                  Real-time mapping and asset tracking across global deployments.
                  Monitor fluid dynamics, pressure points, and structural integrity
                  through our centralized spatial dashboard.
                </p>
              </div>
            </div>
          </div>

          {/* Industrial Hose Card */}
          <div className="bg-surface-container-lowest border border-outline-variant p-8 relative overflow-hidden hover:border-primary transition-colors">
            <div className="relative z-10 flex flex-col h-full justify-between min-h-[320px]">
              <div className="w-12 h-12 bg-surface-container-high border border-outline-variant flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[24px]">precision_manufacturing</span>
              </div>
              <div className="mt-16">
                <h3 className="font-headline-md text-headline-md text-primary mb-3">
                  Industrial Hose Manufacturing
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  High-tensile, climate-resistant hoses engineered for extreme
                  environmental conditions and maximum throughput.
                </p>
              </div>
            </div>
          </div>

          {/* Logistics Card */}
          <div className="bg-surface-container-lowest border border-outline-variant p-8 relative overflow-hidden hover:border-primary transition-colors">
            <div className="relative z-10 flex flex-col h-full justify-between min-h-[240px]">
              <div className="w-12 h-12 bg-surface-container-high border border-outline-variant flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[24px]">route</span>
              </div>
              <div className="mt-8">
                <h3 className="font-headline-md text-[20px] font-bold text-primary mb-2">
                  Global Logistics
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                  Optimized routing and deployment strategies backed by
                  topological analysis.
                </p>
              </div>
            </div>
          </div>

          {/* Infrastructure Card */}
          <div className="md:col-span-2 bg-surface-container-lowest border border-outline-variant p-8 relative overflow-hidden hover:border-primary transition-colors">
            <div className="relative z-10 flex flex-col md:flex-row h-full justify-between items-start md:items-center min-h-[240px] gap-8">
              <div className="flex-1">
                <div className="w-12 h-12 bg-surface-container-high border border-outline-variant flex items-center justify-center text-primary mb-6">
                  <span className="material-symbols-outlined text-[24px]">architecture</span>
                </div>
                <h3 className="font-headline-md text-[20px] font-bold text-primary mb-2">
                  Infrastructure Integration
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Seamless connection protocols between physical pipeline
                  architecture and digital monitoring nodes.
                </p>
              </div>
              {/* Mini Data Viz */}
              <div className="w-full md:w-64 h-32 border border-outline-variant bg-surface flex items-end p-2 gap-1">
                <div className="w-1/5 bg-secondary/40 h-[40%] hover:bg-secondary transition-all cursor-pointer" />
                <div className="w-1/5 bg-secondary/60 h-[70%] hover:bg-secondary transition-all cursor-pointer" />
                <div className="w-1/5 bg-secondary/30 h-[30%] hover:bg-secondary transition-all cursor-pointer" />
                <div className="w-1/5 bg-secondary/80 h-[90%] hover:bg-secondary transition-all cursor-pointer" />
                <div className="w-1/5 bg-secondary/50 h-[50%] hover:bg-secondary transition-all cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
