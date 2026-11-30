import { NavLink, Outlet } from "react-router";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/register", label: "Register as Donor" },
  { to: "/find", label: "Find Donor" },
];

const linkClass = ({ isActive }) =>
  `rounded-full px-4 py-1.5 text-sm font-medium ${isActive ? "bg-primary text-primary-foreground" : "hover:bg-accent"}`;

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-card shadow-sm">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <span className="text-xl font-bold text-primary">🩸 Blood Donor</span>
          <nav className="flex flex-wrap items-center gap-1">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end className={linkClass}>
                {l.label}
              </NavLink>
            ))}
            {user ? (
              <>
                <span className="px-2 text-sm text-muted-foreground">{user.email}</span>
                <Button size="sm" variant="outline" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <NavLink to="/auth" className={linkClass}>
                Login / Signup
              </NavLink>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}
