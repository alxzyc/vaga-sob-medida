import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authFormSchemas, type Credentials } from "@vagasobmedida/core";
import { ArrowRight, Check, FileCheck2, ScanLine } from "lucide-react";
import { supabase } from "../lib";
import { useAuth } from "../auth";
import { m } from "../messages";
import { Button } from "../components/button";
export default function AuthPage({
  mode = "login",
}: {
  mode?: "login" | "signup" | "reset" | "update";
}) {
  const [feedback, setFeedback] = useState("");
  const [failed, setFailed] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();
  const schema = authFormSchemas[mode];
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Credentials>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });
  if (!supabase) return <Navigate to="/configuracao" replace />;
  if (auth.loading)
    return (
      <p role="status" className="loading">
        {m.loading}
      </p>
    );
  if (auth.session && mode === "login")
    return <Navigate to={auth.recovery ? "/nova-senha" : "/"} replace />;
  const title =
    mode === "login"
      ? m.loginTitle
      : mode === "signup"
        ? m.signupTitle
        : mode === "reset"
          ? m.resetTitle
          : m.updateTitle;
  const description =
    mode === "login"
      ? m.loginDescription
      : mode === "signup"
        ? m.signupDescription
        : mode === "reset"
          ? m.resetDescription
          : m.updateDescription;
  const submitLabel =
    mode === "login"
      ? m.signin
      : mode === "signup"
        ? m.signup
        : mode === "reset"
          ? m.reset
          : m.update;
  async function submit(values: Credentials) {
    if (!supabase) return;
    setFeedback("");
    setFailed(false);
    try {
      let error;
      if (mode === "signup")
        ({ error } = await supabase.auth.signUp({
          email: values.email!,
          password: values.password!,
          options: { emailRedirectTo: `${window.location.origin}/entrar` },
        }));
      else if (mode === "reset")
        ({ error } = await supabase.auth.resetPasswordForEmail(values.email!, {
          redirectTo: `${window.location.origin}/nova-senha`,
        }));
      else if (mode === "update")
        ({ error } = await supabase.auth.updateUser({
          password: values.password!,
        }));
      else
        ({ error } = await supabase.auth.signInWithPassword({
          email: values.email!,
          password: values.password!,
        }));
      if (error) throw error;
      if (mode === "update") {
        const result = await supabase.auth.signOut();
        if (result.error) throw result.error;
        setFeedback(m.updated);
      } else if (mode === "signup") setFeedback(m.verify);
      else if (mode === "reset") setFeedback(m.sent);
      else navigate("/", { replace: true });
    } catch {
      setFailed(true);
      setFeedback(mode === "login" ? m.invalid : m.error);
    }
  }
  return (
    <main className="auth-layout" id="main">
      <section className="auth-story">
        <Link to="/" className="brand">
          <ScanLine size={25} />
          {m.brand}
        </Link>
        <div>
          <span className="eyebrow">{m.workspace}</span>
          <h1>{m.authTitle}</h1>
          <p>{m.authDescription}</p>
          <div className="document-art" aria-hidden="true">
            <FileCheck2 size={32} />
            <div className="art-line wide" />
            <div className="art-line" />
            <div className="art-rule" />
            <div className="art-line wide" />
            <div className="art-line wide" />
            <div className="art-line" />
            <span className="art-check">
              <Check size={18} />
            </span>
          </div>
        </div>
        <p className="story-footer">{m.security}</p>
      </section>
      <section className="auth-form">
        <div>
          <span className="eyebrow">{m.brand}</span>
          <h2>{title}</h2>
          <p className="muted">{description}</p>
          {mode === "update" && feedback === m.updated ? null : mode ===
              "update" && !auth.session ? (
            <>
              <p role="alert">{m.expired}</p>
              <Link to="/recuperar-senha">{m.resetTitle}</Link>
            </>
          ) : (
            <form onSubmit={handleSubmit(submit)} noValidate>
              {mode !== "update" && (
                <div className="field">
                  <label htmlFor="email">{m.email}</label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    {...register("email")}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="field-error">
                      {m.emailInvalid}
                    </p>
                  )}
                </div>
              )}
              {mode !== "reset" && (
                <div className="field">
                  <label htmlFor="password">
                    {mode === "update" ? m.newPassword : m.password}
                  </label>
                  <input
                    id="password"
                    type="password"
                    autoComplete={
                      mode === "login" ? "current-password" : "new-password"
                    }
                    {...register("password")}
                    aria-invalid={!!errors.password}
                    aria-describedby="password-help"
                  />
                  <p
                    id="password-help"
                    className={errors.password ? "field-error" : "field-hint"}
                  >
                    {errors.password
                      ? mode === "login"
                        ? m.passwordRequired
                        : m.passwordInvalid
                      : mode !== "login"
                        ? m.passwordHint
                        : ""}
                  </p>
                </div>
              )}
              {mode === "login" && (
                <Link className="forgot" to="/recuperar-senha">
                  {m.forgot}
                </Link>
              )}
              <Button type="submit" disabled={isSubmitting} className="full">
                {isSubmitting ? m.working : submitLabel}
                <ArrowRight size={16} />
              </Button>
            </form>
          )}
          {feedback && (
            <p
              className={failed ? "notice error" : "notice"}
              role={failed ? "alert" : "status"}
            >
              {feedback}
            </p>
          )}
          <div className="auth-links">
            {mode === "login" ? (
              <Link to="/criar-conta">{m.signup}</Link>
            ) : (
              <Link to="/entrar">{m.back}</Link>
            )}
          </div>
          <p className="privacy-note">{m.privacy}</p>
        </div>
      </section>
    </main>
  );
}
