import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiShoppingCart, FiX } from "react-icons/fi";
import { useCart } from "../../context/CartContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/repairs", label: "Repairs" },
  { to: "/repairs/track", label: "Track Repair" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/assets/logo-transparent.png"
            alt="PJ EVO TECH logo"
            className="h-11 w-auto object-contain sm:h-12"
          />
          <span className="hidden font-display text-xl font-semibold tracking-wide sm:inline">
            PJ EVO TECH
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm transition ${isActive ? "text-copper" : "text-cream hover:text-copper"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/cart" className="relative text-xl text-cream">
            <FiShoppingCart />
            {itemCount > 0 ? (
              <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-copper text-[10px] text-bg">
                {itemCount}
              </span>
            ) : null}
          </Link>
        </nav>

        <button className="text-2xl md:hidden" onClick={() => setOpen((value) => !value)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-border bg-surface px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-sm ${isActive ? "text-copper" : "text-cream hover:text-copper"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/cart"
              onClick={() => setOpen(false)}
              className="text-sm text-cream hover:text-copper"
            >
              Cart ({itemCount})
            </NavLink>
          </div>
        </nav>
      ) : null}
    </header>
  );
};

export default Navbar;

