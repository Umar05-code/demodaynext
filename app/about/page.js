export const metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <>

      <section className="about">
        <div className="container">

          <h1>About Our Brand</h1>

          <p>
            We create innovative smartphones designed for performance,
            photography, and everyday productivity.
          </p>

          <div className="about-grid">

            <div className="about-card">
              <h2>Innovation</h2>
              <p>
                We continuously develop advanced technologies to improve the
                user experience.
              </p>
            </div>

            <div className="about-card">
              <h2>Design</h2>
              <p>
                Premium materials and elegant craftsmanship define every
                product.
              </p>
            </div>

            <div className="about-card">
              <h2>Quality</h2>
              <p>
                Every device undergoes strict quality testing before reaching
                customers.
              </p>
            </div>

          </div>

        </div>
      </section>

    </>
  );
}