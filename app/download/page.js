

const downloads = [
  {
    id: 1,
    title: "Phone Software",
    version: "v15.0.2",
    size: "2.3 GB",
  },
  {
    id: 2,
    title: "USB Driver",
    version: "v3.1.0",
    size: "45 MB",
  },
  {
    id: 3,
    title: "PC Suite",
    version: "v6.5.4",
    size: "185 MB",
  },
  {
    id: 4,
    title: "User Manual",
    version: "PDF",
    size: "8 MB",
  },
];

export default function DownloadsPage() {
  return (
    <>

      <section className="downloads-page">
        <div className="container">
          <h1>Downloads</h1>

          <p className="subtitle">
            Download software, drivers and user manuals for your devices.
          </p>

          <div className="downloads-grid">
            {downloads.map((item) => (
              <div className="download-card" key={item.id}>
                <h2>{item.title}</h2>

                <p>Version: {item.version}</p>

                <p>File Size: {item.size}</p>

                <button>Download</button>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}