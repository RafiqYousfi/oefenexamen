import { useState } from "react";
import data from "../data/data";
import Cards from "../components/Cards";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortOrder, setSortOrder] = useState("none");

  const filteredData = data
    .filter((zaal) => {
      const matchesSearch =
        zaal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        zaal.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = maxPrice ? zaal.cost <= Number(maxPrice) : true;
      return matchesSearch && matchesPrice;
    })
    .sort((a, b) => {
      if (sortOrder === "highToLow") {
        return b.cost - a.cost;
      }
      if (sortOrder === "lowToHigh") {
        return a.cost - b.cost;
      }
      return 0;
    });
  return (
    <div>
      {" "}
      <h1 className="homeh1">Welkom bij onze zaalverhuur</h1>{" "}
      <p className="homep">Reserveer eenvoudig uw evenementenzaal.</p>{" "}
      {/* FILTERS */}{" "}
      <div className="filters">
        {" "}
        <input
          className="search-bar"
          type="text"
          placeholder="Zoek op naam of locatie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />{" "}
        <input
          className="price-filter"
          type="number"
          placeholder="Max prijs"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />{" "}
        {/* SORT */}{" "}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          {" "}
          <option value="none">Geen sortering</option>{" "}
          <option value="highToLow">Prijs: hoog → laag</option>{" "}
          <option value="lowToHigh">Prijs: laag → hoog</option>{" "}
        </select>{" "}
      </div>{" "}
      <Cards data={filteredData} />{" "}
    </div>
  );
}
export default Home;
