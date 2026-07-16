// app/login/page.tsx
import { login } from "./actions";

// Next.js 16: searchParams is a Promise — await it.
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <section className="auth">
      <h1>Sign in</h1>
      <p className="muted">
        Demo users: <code>ada</code> / <code>lovelace</code> — or{" "}
        <code>grace</code> / <code>hopper</code>
      </p>
      {error && <p className="auth-error">Invalid username or password.</p>}
      <form action={login} className="auth-form">
        <label>
          Username
          <input name="username" autoComplete="username" required />
        </label>
        <label>
          Password
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        <button type="submit">Sign in</button>
      </form>
    </section>
  );
}