

const news = [
  {
    id: 1,
    title: "New X Series Launch",
    date: "20 July 2026",
    image: "/images/news1.jpg",
    description:
      "Discover our latest flagship smartphone with a premium camera system.",
  },
  {
    id: 2,
    title: "AI Camera Update",
    date: "18 July 2026",
    image: "/images/news2.jpg",
    description:
      "A new software update brings smarter AI photography features.",
  },
  {
    id: 3,
    title: "Fast Charging Technology",
    date: "15 July 2026",
    image: "/images/news3.jpg",
    description:
      "Our newest charging technology delivers more power in less time.",
  },
];

export default function NewsPage() {
  return (
    <>


      <section className="news-page">
        <div className="container">
          <h1>Latest News</h1>

          <div className="news-grid">
            {news.map((item) => (
              <div className="news-card" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="news-info">
                  <span>{item.date}</span>

                  <h2>{item.title}</h2>

                  <p>{item.description}</p>

                  <button>Read More</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


    </>
  );
}