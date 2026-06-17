import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center pt-16 pb-24 border-b border-outline-variant overflow-hidden bg-surface-container-lowest topo-bg">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Longxi Brand Graphic"
          className="w-full h-full object-cover opacity-10"
          src="/hero-bg.jpg"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/90 to-transparent" />
      </div>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
        {/* Content Column */}
        <div className="lg:col-span-6 space-y-8">
          <div className="inline-flex items-center space-x-2 bg-surface-container-high px-3 py-1 border border-outline-variant">
            <span className="w-2 h-2 rounded-full bg-secondary-fixed" />
            <span className="font-label-mono text-label-mono text-on-surface-variant uppercase tracking-wider">
              Global Operations Active
            </span>
          </div>

          <h1 className="font-headline-xl text-headline-xl md:text-[56px] md:leading-[64px] text-primary">
            Precision Engineering Meets{" "}
            <span className="text-secondary">Geospatial Intelligence.</span>
          </h1>

          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
            Longxi Hose Limited delivers heavy-duty industrial manufacturing
            driven by advanced mapping logistics. We bridge physical
            infrastructure with digital accuracy.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              to="/infrastructure"
              className="bg-primary-container text-on-primary font-body-md text-body-md px-8 py-3 hover:bg-primary transition-colors flex items-center justify-center space-x-2 no-underline"
            >
              <span>Explore Infrastructure</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-outline-variant/50">
            <div>
              <div className="font-headline-md text-headline-md text-primary">50+</div>
              <div className="font-label-mono text-label-mono text-on-surface-variant">
                Countries Served
              </div>
            </div>
            <div>
              <div className="font-headline-md text-headline-md text-primary">12M</div>
              <div className="font-label-mono text-label-mono text-on-surface-variant">
                Meters Deployed
              </div>
            </div>
            <div>
              <div className="font-headline-md text-headline-md text-primary">99.9%</div>
              <div className="font-label-mono text-label-mono text-on-surface-variant">
                Tracking Accuracy
              </div>
            </div>
          </div>
        </div>

        {/* GIS Map Abstract Visual */}
        <div className="lg:col-span-6 relative h-[500px] hidden lg:block">
          <div className="absolute inset-0 bg-surface border border-outline-variant flex items-center justify-center overflow-hidden">
            <div className="w-full h-full grid-bg absolute inset-0" />

            <div className="relative w-full h-full p-8 flex flex-col justify-between">
              <div className="flex justify-between items-start z-10">
                <div className="bg-white/80 backdrop-blur-sm border border-outline-variant p-3">
                  <div className="font-label-mono text-label-mono text-on-surface-variant mb-1">
                    NODE_ALPHA_01
                  </div>
                  <div className="text-xs text-primary font-bold">
                    FLOW RATE: OPTIMAL
                  </div>
                </div>
                <div className="flex flex-col space-y-2">
                  <button className="w-8 h-8 bg-white border border-outline-variant flex items-center justify-center hover:bg-surface-container-low">
                    <span className="material-symbols-outlined text-[18px]">add</span>
                  </button>
                  <button className="w-8 h-8 bg-white border border-outline-variant flex items-center justify-center hover:bg-surface-container-low">
                    <span className="material-symbols-outlined text-[18px]">remove</span>
                  </button>
                </div>
              </div>

              {/* Central Connection Node */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative w-32 h-32">
                  <div className="absolute inset-0 border-2 border-secondary/30 rounded-full" />
                  <div className="absolute inset-4 border border-secondary/50 rounded-full" />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-secondary rounded-full" />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-secondary rounded-full ping-layer" />
                  <div className="absolute top-1/2 left-1/2 w-[200px] h-[1px] bg-secondary/40 origin-left transform -rotate-45" />
                  <div className="absolute top-1/2 left-1/2 w-[150px] h-[1px] bg-secondary/40 origin-left transform rotate-[15deg]" />
                  <div className="absolute top-1/2 left-1/2 w-[180px] h-[1px] bg-secondary/40 origin-left transform rotate-[135deg]" />
                </div>
              </div>

              <div className="flex justify-start z-10">
                <div className="bg-white/80 backdrop-blur-sm border border-outline-variant p-4 w-64">
                  <div className="flex justify-between items-center border-b border-outline-variant pb-2 mb-2">
                    <span className="font-label-mono text-[12px] text-on-surface-variant">
                      ASSET STATUS
                    </span>
                    <span className="w-2 h-2 rounded-full bg-secondary" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-on-surface-variant">Pressure</span>
                      <span className="font-label-mono text-primary">120 PSI</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-on-surface-variant">Temp</span>
                      <span className="font-label-mono text-primary">42°C</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
