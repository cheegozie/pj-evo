import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa6";

const Footer = () => {
  const phone1 = import.meta.env.VITE_COMPANY_PHONE_1 || "08144401149";
  const phone2 = import.meta.env.VITE_COMPANY_PHONE_2 || "08052520580";
  const address =
    import.meta.env.VITE_COMPANY_ADDRESS ||
    "Shop 41 Corner Stone Plaza, Alaba International Market, Ojo, Lagos";
  const whatsapp = import.meta.env.VITE_WHATSAPP || "2348144401149";

  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <img
            src="/assets/logo-transparent.png"
            alt="PJ EVO TECH logo"
            className="h-14 w-auto object-contain"
          />
          <h3 className="font-display text-2xl text-cream">PJ EVO TECH</h3>
          <p className="mt-2 text-sm text-muted">PJ EVO Technologies</p>
          <p className="mt-4 text-sm text-muted">{address}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-copper">Navigate</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <Link to="/" className="hover:text-cream">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-cream">
                Products
              </Link>
            </li>
            <li>
              <Link to="/repairs" className="hover:text-cream">
                Repairs
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-cream">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-copper">Call Us</h4>
          <p className="mt-3 text-sm text-muted">{phone1}</p>
          <p className="text-sm text-muted">{phone2}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-copper">Social</h4>
          <div className="mt-3 flex items-center gap-3 text-lg text-muted">
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border p-2 hover:text-cream"
            >
              <FaWhatsapp />
            </a>
            <a
              href="https://instagram.com/pjevo_tech"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border p-2 hover:text-cream"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="https://facebook.com/pjevotechnologies"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border p-2 hover:text-cream"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted">
        {new Date().getFullYear()} PJ EVO TECH. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

