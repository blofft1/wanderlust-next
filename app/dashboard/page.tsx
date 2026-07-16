// app/dashboard/page.tsx
import { getSessionUser, getSavedTrips } from "@/lib/auth";
import { articles } from "@/content/articles";
import { toggleTrip, logout } from "./actions";

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) return null; // proxy already guards this, but stay safe

  const saved = new Set(getSavedTrips(user.username));

  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome back, {user.name}</h1>
        <form action={logout}>
          <button className="link-btn" type="submit">Sign out</button>
        </form>
      </div>

      <p className="muted">
        You have <strong>{saved.size}</strong> saved trip{saved.size === 1 ? "" : "s"}.
        This page is different for every user — try signing in as <code>grace</code>.
      </p>

      <h2>All trips</h2>
      <ul className="trip-list">
        {articles.map((a) => (
          <li key={a.slug} className="trip-row">
            <span>{a.title}</span>
            <form action={toggleTrip}>
              <input type="hidden" name="slug" value={a.slug} />
              <button className={saved.has(a.slug) ? "save-btn is-saved" : "save-btn"} type="submit">
                {saved.has(a.slug) ? "★ Saved" : "☆ Save"}
              </button>
            </form>
          </li>
        ))}
      </ul>
    </section>
  );
}