

export default function SupportPage() {
  return (
    <>


      <section className="support">
        <div className="container">
          <h1>Support Center</h1>

          <p>
            Find answers, download software, or contact our support team.
          </p>

          <div className="support-grid">
            <div className="support-card">
              <h2>📱 Software Update</h2>
              <p>Download the latest firmware and security updates.</p>
              <button>View</button>
            </div>

            <div className="support-card">
              <h2>🛠 Repair Service</h2>
              <p>Find an authorized repair center near you.</p>
              <button>View</button>
            </div>

            <div className="support-card">
              <h2>📖 User Guide</h2>
              <p>Read user manuals and product documentation.</p>
              <button>View</button>
            </div>

            <div className="support-card">
              <h2>💬 Contact Support</h2>
              <p>Get help from our customer support specialists.</p>
              <button>Contact</button>
            </div>
          </div>
        </div>
      </section>


    </>
  );
}