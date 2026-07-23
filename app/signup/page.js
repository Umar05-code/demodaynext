
import Link from "next/link";

export const metadata = {
  title: "Sign Up | Vivo Style",
};

export default function SignupPage() {
  return (
    <>


      <section className="signup-page">
        <div className="signup-card">
          <h1>Create Account</h1>

          <p>Join our community and explore the latest products.</p>

          <form className="signup-form">
            <input
              type="text"
              placeholder="Full Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="tel"
              placeholder="Phone Number"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <input
              type="password"
              placeholder="Confirm Password"
            />

            <button type="submit">
              Create Account
            </button>
          </form>

          <div className="signup-links">
            <Link href="/login">
              Already have an account? Login
            </Link>
          </div>
        </div>
      </section>


    </>
  );
}