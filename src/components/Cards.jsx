import { Link } from "react-router-dom";

const Cards = ({ data }) => {
  return (
    <section className="cards-container">
      {data.map((item) => (
        <div className="card" key={item.id}>
          <div className="card-content">
            <h2>{item.name}</h2>
            <h3>{item.location}</h3>
            <h3>{item.cost}</h3>
          </div>

          <Link
            to={`/zaal/${item.id}`}
            className="card-button"
          >
            Meer info
          </Link>
        </div>
      ))}
    </section>
  );
};

export default Cards;