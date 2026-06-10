import { useParams } from "react-router-dom";
import data from "../data/data";

function ZaalInfo() {
  const { id } = useParams();

  const zaal = data.find(
    (item) => item.id === Number(id)
  );

  if (!zaal) {
    return <h1>Zaal niet gevonden</h1>;
  }

  return (
    <div className="zaal-detail">

      <div className="gallery">
        {zaal.images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={zaal.name}
          />
        ))}
      </div>

      <div className="zaal-content">

        <div className="info">
          <h1>{zaal.name}</h1>

          <h3>Beschrijving</h3>

          <p>{zaal.description}</p>

          <h3>Attributen</h3>

          <ul>
            {zaal.attributes.map(
              (attribute, index) => (
                <li key={index}>
                  {attribute}
                </li>
              )
            )}
          </ul>
        </div>

        <div className="reservation-card">
          <h2>Reserveren</h2>

          <p>Datum: --/--/----</p>
          <p>Tijd: --:--</p>

          <button disabled>
            Reserveren
          </button>
        </div>

      </div>
    </div>
  );
}

export default ZaalInfo;