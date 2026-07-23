

export const metadata = {
  title: "Contact | Vivo Style",
};

export default function ContactPage() {
  return (
    <>

      <section className="contact-page">
        <div className="container">
          <h1>Contact Us</h1>

          <p className="subtitle">
            We'd love to hear from you. Send us a message and we'll get back to
            you as soon as possible.
          </p>

          <div className="contact-wrapper">
            <div className="contact-info">
              <h2>Our Office</h2>

              <div className="info-box">
                <h3>📍 Address</h3>
                <p>Tashkent, Uzbekistan</p>
              </div>

              <div className="info-box">
                <h3>📞 Phone</h3>
                <p>+998 90 123 45 67</p>
              </div>

              <div className="info-box">
                <h3>✉️ Email</h3>
                <p>support@example.com</p>
              </div>

              <div className="info-box">
                <h3>🕒 Working Hours</h3>
                <p>Monday - Friday, 09:00 - 18:00</p>
              </div>
            </div>

            <form className="contact-form">
              <input type="text" placeholder="Full Name" />
              <input type="email" placeholder="Email Address" />
              <input type="text" placeholder="Subject" />

              <textarea
                rows="6"
                placeholder="Write your message..."
              ></textarea>

              <button type="submit">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

    </>
  );
}