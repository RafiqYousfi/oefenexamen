import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("ingelogdeGebruiker");

    alert("Je bent uitgelogd!");

    navigate("/");
  }, [navigate]);

  return <p>Uitloggen...</p>;
}

export default Logout;