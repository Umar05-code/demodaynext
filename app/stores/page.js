import stores from "../data/stores";

export default function StoresPage() {
  return (
    <div className="stores">

      <h1>Store Locator</h1>

      <div className="stores-grid">

        {stores.map((store) => (

          <div className="store-card" key={store.id}>

            <h2>{store.name}</h2>

            <p>{store.address}</p>

            <p>{store.phone}</p>

            <a
              href={store.map}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="map-btn">
                View on Map
              </button>
            </a>

          </div>

        ))}

      </div>

    </div>
  );
}