import React, { Component, Suspense, lazy, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider, Protected } from "./auth";
import { m } from "./messages";
import "./styles.css";
const AuthPage = lazy(() => import("./pages/auth-page"));
const Shell = lazy(() => import("./shell"));
const Overview = lazy(() => import("./pages/overview"));
const Settings = lazy(() => import("./pages/settings"));
class ErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <main className="loading">
        <h1>{m.unexpected}</h1>
        <button onClick={() => window.location.reload()}>{m.retry}</button>
      </main>
    ) : (
      this.props.children
    );
  }
}
try {
  document.documentElement.dataset.theme =
    localStorage.getItem("theme") === "dark" ? "dark" : "light";
} catch {
  /* Default to light when storage is unavailable. */
}
const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30_000 } },
});
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AuthProvider>
            <Suspense
              fallback={
                <p className="loading" role="status">
                  {m.loading}
                </p>
              }
            >
              <Routes>
                <Route path="/entrar" element={<AuthPage key="login" />} />
                <Route
                  path="/criar-conta"
                  element={<AuthPage key="signup" mode="signup" />}
                />
                <Route
                  path="/recuperar-senha"
                  element={<AuthPage key="reset" mode="reset" />}
                />
                <Route
                  path="/nova-senha"
                  element={<AuthPage key="update" mode="update" />}
                />
                <Route element={<Shell setup />}>
                  <Route path="/configuracao" element={<Overview setup />} />
                </Route>
                <Route
                  element={
                    <Protected>
                      <Shell />
                    </Protected>
                  }
                >
                  <Route index element={<Overview />} />
                  <Route path="/configuracoes" element={<Settings />} />
                </Route>
                <Route
                  path="*"
                  element={
                    <main className="loading">
                      <h1>{m.notFound}</h1>
                      <Link to="/">{m.home}</Link>
                    </main>
                  }
                />
              </Routes>
            </Suspense>
          </AuthProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </ErrorBoundary>
  </React.StrictMode>,
);
