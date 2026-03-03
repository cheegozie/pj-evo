import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiBox, FiGrid, FiLogOut, FiMail, FiMenu, FiTool, FiTruck } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { to: "/admin", label: "Dashboard", icon: FiGrid },
  { to: "/admin/products", label: "Products", icon: FiBox },
  { to: "/admin/orders", label: "Orders", icon: FiTruck },
  { to: "/admin/repairs", label: "Repairs", icon: FiTool },
  { to: "/admin/messages", label: "Messages", icon: FiMail },
];

const Sidebar = ({ onNavigate }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  return (
    <aside className="flex h-full w-72 flex-col border-r border-border bg-surface p-5">
      <img src="/assets/logo-transparent.png" alt="PJ EVO TECH logo" className="h-14 w-auto object-contain" />
      <h2 className="font-display text-3xl text-cream">PJ EVO TECH Admin</h2>
      <p className="mt-1 text-xs uppercase tracking-wider text-muted">PJ EVO Technologies</p>
      <nav className="mt-8 flex flex-1 flex-col gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            end={item.to === "/admin"}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-md px-3 py-2 text-sm ${
                isActive ? "bg-sienna/40 text-copper" : "text-muted hover:bg-surface-2 hover:text-cream"
              }`
            }
          >
            <item.icon />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm text-muted hover:text-cream"
      >
        <FiLogOut />
        Logout
      </button>
    </aside>
  );
};

const AdminLayout = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg">
      <div className="border-b border-border p-4 md:hidden">
        <button
          className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm"
          onClick={() => setOpen(true)}
        >
          <FiMenu />
          Menu
        </button>
      </div>
      <div className="mx-auto flex max-w-[1600px]">
        <div className="hidden min-h-screen md:block">
          <Sidebar />
        </div>
        <AnimatePresence>
          {open ? (
            <motion.div
              className="fixed inset-0 z-50 bg-black/70 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            >
              <motion.div
                initial={{ x: -260 }}
                animate={{ x: 0 }}
                exit={{ x: -260 }}
                transition={{ duration: 0.22 }}
                className="h-full"
                onClick={(event) => event.stopPropagation()}
              >
                <Sidebar onNavigate={() => setOpen(false)} />
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <main className="w-full p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

