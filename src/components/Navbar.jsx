import { Link, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { label: "GIS Intelligence", path: "/" },
  { label: "Industrial Hose", path: "/products" },
  { label: "Infrastructure", path: "/infrastructure" },
  { label: "Projects", path: "/projects" },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="bg-surface w-full top-0 sticky border-b border-outline-variant z-50">
      <div className="relative flex items-center h-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <Link
          to="/"
          className="flex items-center gap-2 font-headline-md text-headline-md font-bold text-primary tracking-tight no-underline shrink-0"
        >
          <img alt="Longxi Hose Ltd Logo" className="h-8 w-auto object-contain" src="/logo.png" />
          Longxi Hose Ltd
        </Link>

        <ul className="hidden md:flex gap-gutter items-center absolute left-1/2 -translate-x-1/2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.path;
            return (
              <li
                key={item.path}
                className={`${
                  isActive
                    ? "text-primary font-bold border-b-2 border-primary pb-1"
                    : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
                } transition-colors duration-200 cursor-pointer active:scale-95 px-2 py-1`}
              >
                <Link to={item.path} className="font-body-md text-body-md no-underline text-inherit whitespace-nowrap">
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button className="md:hidden text-primary ml-auto">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  );
}
