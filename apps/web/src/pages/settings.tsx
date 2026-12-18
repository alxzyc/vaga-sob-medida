import { useAuth } from "../auth";
import { ThemeButton } from "../shell";
import { m } from "../messages";
export default function Settings() {
  const { session } = useAuth();
  return (
    <div className="overview">
      <div className="page-intro">
        <span className="eyebrow">{m.nav.settings}</span>
        <h1>{m.account}</h1>
        <p>{m.accountDescription}</p>
      </div>
      <section className="settings-panel">
        <h2>{m.session}</h2>
        <p>{session?.user.email}</p>
        <hr />
        <h2>{m.appearance}</h2>
        <ThemeButton />
        <hr />
        <p className="muted">{m.privacy}</p>
      </section>
    </div>
  );
}
