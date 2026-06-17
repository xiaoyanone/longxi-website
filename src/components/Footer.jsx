export default function Footer() {
  return (
    <footer className="bg-primary-container w-full bottom-0 border-t border-outline-variant mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter py-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="md:col-span-1 mb-8 md:mb-0">
          <div className="font-headline-sm font-black text-on-primary mb-4">
            Longxi Hose Ltd
          </div>
          <p className="font-body-md text-body-md text-on-primary opacity-80 text-sm">
            &copy; 2024 Longxi Hose Limited. Precision Engineering &amp;
            Geospatial Intelligence.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label-mono text-label-mono text-on-primary uppercase tracking-wider mb-2">
            Solutions
          </span>
          <a className="text-on-primary opacity-70 hover:opacity-100 transition-colors font-body-md text-body-md" href="#">
            Asset Tracking
          </a>
          <a className="text-on-primary opacity-70 hover:opacity-100 transition-colors font-body-md text-body-md" href="#">
            Pipeline Integrity
          </a>
          <a className="text-on-primary opacity-70 hover:opacity-100 transition-colors font-body-md text-body-md" href="#">
            Quality Control
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label-mono text-label-mono text-on-primary uppercase tracking-wider mb-2">
            Company
          </span>
          <a className="text-on-primary opacity-70 hover:opacity-100 transition-colors font-body-md text-body-md" href="#">
            Global Logistics
          </a>
          <a className="text-on-primary opacity-70 hover:opacity-100 transition-colors font-body-md text-body-md" href="#">
            Privacy Policy
          </a>
          <a className="text-on-primary opacity-70 hover:opacity-100 transition-colors font-body-md text-body-md" href="#">
            Terms of Service
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label-mono text-label-mono text-on-primary uppercase tracking-wider mb-2">
            Connect
          </span>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-on-primary opacity-70 hover:opacity-100 cursor-pointer transition-colors">
              language
            </span>
            <span className="material-symbols-outlined text-on-primary opacity-70 hover:opacity-100 cursor-pointer transition-colors">
              mail
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
