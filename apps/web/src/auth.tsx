import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Session } from "@supabase/supabase-js";
import { Navigate, useLocation } from "react-router";
import { supabase } from "./lib";
import { m } from "./messages";
type AuthState = {
  session: Session | null;
  loading: boolean;
  recovery: boolean;
  error: boolean;
};
const AuthContext = createContext<AuthState>({
  session: null,
  loading: true,
  recovery: false,
  error: false,
});
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    session: null,
    loading: !!supabase,
    recovery: false,
    error: false,
  });
  useEffect(() => {
    if (!supabase) return;
    let active = true;
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (active)
        setState((previous) => ({
          session,
          loading: false,
          error: false,
          recovery:
            event === "PASSWORD_RECOVERY" ||
            (previous.recovery && event !== "SIGNED_OUT"),
        }));
    });
    void supabase.auth
      .getSession()
      .then(({ error }) => {
        if (active && error)
          setState({
            session: null,
            loading: false,
            recovery: false,
            error: true,
          });
      })
      .catch(() => {
        if (active)
          setState({
            session: null,
            loading: false,
            recovery: false,
            error: true,
          });
      });
    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);
  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
export function Protected({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const location = useLocation();
  if (auth.loading)
    return (
      <p className="loading" role="status">
        {m.loading}
      </p>
    );
  if (auth.error)
    return (
      <div className="loading">
        <p role="alert">{m.error}</p>
        <button onClick={() => window.location.reload()}>{m.retry}</button>
      </div>
    );
  if (!supabase) return <Navigate to="/configuracao" replace />;
  if (!auth.session)
    return (
      <Navigate to="/entrar" state={{ from: location.pathname }} replace />
    );
  if (auth.recovery) return <Navigate to="/nova-senha" replace />;
  return children;
}
