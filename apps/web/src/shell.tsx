import { useState, useSyncExternalStore } from "react";
import { NavLink, Outlet } from "react-router";
import {
  LayoutDashboard,
  Search,
  SlidersHorizontal,
  UserRound,
  Files,
  BriefcaseBusiness,
  Settings2,
  ScanLine,
  PanelLeftClose,
  Menu,
  Moon,
  Sun,
  LogOut,
  LockKeyhole,
} from "lucide-react";
import { m } from "./messages";
import { supabase } from "./lib";
import { Button } from "./components/button";
function subscribeTheme(onChange: () => void) {
  window.addEventListener("themechange", onChange);
  return () => window.removeEventListener("themechange", onChange);
}
export function ThemeButton() {
  const dark = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.dataset.theme === "dark",
  );
  function toggle() {
    const next = !dark;
    document.documentElement.dataset.theme = next ? "dark" : "light";
    window.dispatchEvent(new Event("themechange"));
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* Storage may be disabled. */
    }
  }
  return (
    <Button variant="ghost" onClick={toggle} aria-label={m.theme}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
      <span>{dark ? m.light : m.dark}</span>
    </Button>
  );
}
export default function Shell({ setup = false }: { setup?: boolean }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const pending = [
    [Search, m.nav.jobs],
    [SlidersHorizontal, m.nav.searches],
    [UserRound, m.nav.profile],
    [Files, m.nav.resumes],
    [BriefcaseBusiness, m.nav.applications],
  ] as const;
  async function logout() {
    setBusy(true);
    setError(false);
    try {
      const result = await supabase?.auth.signOut();
      if (result?.error) setError(true);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="app-shell">
      <a href="#main" className="skip-link">
        {m.skip}
      </a>
      <header className="mobile-header">
        <span className="brand">
          <ScanLine size={22} />
          {m.brand}
        </span>
        <Button
          variant="ghost"
          aria-label={open ? m.close : m.menu}
          aria-expanded={open}
          aria-controls="sidebar"
          onClick={() => setOpen(!open)}
        >
          {open ? <PanelLeftClose /> : <Menu />}
        </Button>
      </header>
      {open && (
        <button
          className="drawer-overlay"
          onClick={() => setOpen(false)}
          aria-label={m.close}
        />
      )}
      <aside id="sidebar" className={`sidebar ${open ? "is-open" : ""}`}>
        <a href="/" className="brand">
          <span className="brand-icon">
            <ScanLine size={21} />
          </span>
          {m.brand}
        </a>
        <div className="workspace-label">
          <span className="workspace-dot" />
          {m.workspace}
        </div>
        <nav aria-label={m.workspace}>
          <NavLink
            to={setup ? "/configuracao" : "/"}
            end
            onClick={() => setOpen(false)}
          >
            <LayoutDashboard size={18} />
            {m.nav.overview}
          </NavLink>
          {pending.map(([Icon, label]) => (
            <span
              key={label}
              className="nav-pending"
              aria-disabled="true"
              title={m.unavailable}
            >
              <Icon size={18} />
              {label}
              <span className="pending-dot" />
            </span>
          ))}
        </nav>
        <div className="sidebar-bottom">
          {!setup && (
            <NavLink to="/configuracoes" onClick={() => setOpen(false)}>
              <Settings2 size={18} />
              {m.nav.settings}
            </NavLink>
          )}
          <ThemeButton />
          {!setup && (
            <Button
              variant="ghost"
              disabled={busy}
              onClick={() => void logout()}
            >
              <LogOut size={18} />
              {busy ? m.working : m.signout}
            </Button>
          )}
          {error && (
            <p role="alert" className="field-error">
              {m.error}
            </p>
          )}
          <div className="sidebar-note">
            <LockKeyhole size={15} />
            <span>{m.security}</span>
          </div>
        </div>
      </aside>
      <div className="workspace-content">
        <header className="topbar">
          <span>{m.workspace}</span>
          <span className="stage-badge">
            <span />
            {setup ? m.setupBadge : m.foundation}
          </span>
        </header>
        <main id="main" tabIndex={-1}>
          <Outlet />
        </main>
        <footer className="app-footer">
          {m.tagline}
          <span>{m.brand}</span>
        </footer>
      </div>
    </div>
  );
}
