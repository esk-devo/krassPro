import { Link } from "react-router-dom";
import { company } from "../data/company";
import logoWhite from "../assets/krasspro-white.png";

export default function Footer() {
  const year = new Date().getFullYear();
  const hasContact = Boolean(company.address || company.phone || company.email);

  // Alternatives to try: background #0d0d0d or #161616; line thickness 2px or 4px.
  return (
    <footer className="relative bg-footer text-text-light py-16 pb-8">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="max-w-[1200px] mx-auto px-5">
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${hasContact ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-12 mb-12`}
        >
          <div>
            <img
              src={logoWhite}
              alt="Krass Pro Logo"
              className="w-[120px] mb-4"
            />
            <p className="text-white/70 leading-relaxed">
              Building Egypt's future with excellence, innovation, and
              precision.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-text-light">
              Quick Links
            </h4>
            <ul className="list-none space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-white/70 hover:text-primary focus-visible:text-primary transition-colors duration-200 hover:translate-x-1 focus-visible:translate-x-1 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/#about"
                  className="text-white/70 hover:text-primary focus-visible:text-primary transition-colors duration-200 hover:translate-x-1 focus-visible:translate-x-1 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/#services"
                  className="text-white/70 hover:text-primary focus-visible:text-primary transition-colors duration-200 hover:translate-x-1 focus-visible:translate-x-1 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="text-white/70 hover:text-primary focus-visible:text-primary transition-colors duration-200 hover:translate-x-1 focus-visible:translate-x-1 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  Projects
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-text-light">
              Services
            </h4>
            <ul className="list-none space-y-2">
              <li>
                <Link
                  to="/#services"
                  className="text-white/70 hover:text-primary focus-visible:text-primary transition-colors duration-200 hover:translate-x-1 focus-visible:translate-x-1 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  Residential
                </Link>
              </li>
              <li>
                <Link
                  to="/#services"
                  className="text-white/70 hover:text-primary focus-visible:text-primary transition-colors duration-200 hover:translate-x-1 focus-visible:translate-x-1 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  Commercial
                </Link>
              </li>
              <li>
                <Link
                  to="/#services"
                  className="text-white/70 hover:text-primary focus-visible:text-primary transition-colors duration-200 hover:translate-x-1 focus-visible:translate-x-1 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  Infrastructure
                </Link>
              </li>
            </ul>
          </div>
          {hasContact && (
            <div>
              <h4 className="text-lg font-semibold mb-4 text-text-light">
                Contact
              </h4>
              <ul className="list-none space-y-2 text-white/70">
                {company.phone && <li>{company.phone}</li>}
                {company.email && <li>{company.email}</li>}
                {company.address &&
                  (company.mapUrl ? (
                    <a
                      href={company.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open Krass Pro location in Google Maps"
                      className="mt-3 block leading-relaxed text-gray-400 transition-colors hover:text-primary"
                    >
                      {company.address}
                    </a>
                  ) : (
                    <p className="mt-3 leading-relaxed text-gray-400">
                      {company.address}
                    </p>
                  ))}
              </ul>
            </div>
          )}
        </div>
        <div className="text-center pt-8 border-t border-white/10">
          <p className="text-white/50">
            &copy; {year} Krass Pro Construction. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
