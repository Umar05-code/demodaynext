
import Link from "next/link";

export const metadata = {
  title: "Login | Vivo Style",
};

export default function LoginPage() {
  return (
    <>


      <section className="auth-page">
        <div className="auth-card">

          <h1>Welcome Back</h1>

          <p>Sign in to your account.</p>

          <form className="auth-form">

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <button type="submit">
              Login
            </button>

          </form>

          <div className="auth-links">
            <Link href="/signup">
              Create an account
            </Link>

            <Link href="#">
              Forgot password?
            </Link>
          </div>

        </div>
      </section>

    </>
  );
}