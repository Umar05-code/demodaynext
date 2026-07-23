

const phones = [
  {
    name: "X200 Pro",
    display: "6.78 OLED",
    processor: "Snapdragon 8 Elite",
    camera: "200 MP",
    battery: "6000 mAh",
    charging: "120W",
  },
  {
    name: "V50 Pro",
    display: "6.67 AMOLED",
    processor: "Dimensity 9300",
    camera: "50 MP",
    battery: "5500 mAh",
    charging: "90W",
  },
  {
    name: "Y300",
    display: "6.68 LCD",
    processor: "Snapdragon 7 Gen",
    camera: "64 MP",
    battery: "5000 mAh",
    charging: "44W",
  },
];

export default function ComparePage() {
  return (
    <>

      <section className="compare-page">
        <div className="container">
          <h1>Compare Phones</h1>

          <p className="subtitle">
            Compare specifications to choose the right smartphone.
          </p>

          <div className="table-wrapper">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Specification</th>
                  {phones.map((phone) => (
                    <th key={phone.name}>{phone.name}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Display</td>
                  {phones.map((phone) => (
                    <td key={phone.name + "-display"}>
                      {phone.display}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td>Processor</td>
                  {phones.map((phone) => (
                    <td key={phone.name + "-processor"}>
                      {phone.processor}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td>Camera</td>
                  {phones.map((phone) => (
                    <td key={phone.name + "-camera"}>
                      {phone.camera}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td>Battery</td>
                  {phones.map((phone) => (
                    <td key={phone.name + "-battery"}>
                      {phone.battery}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td>Charging</td>
                  {phones.map((phone) => (
                    <td key={phone.name + "-charging"}>
                      {phone.charging}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </>
  );
}