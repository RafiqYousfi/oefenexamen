import { useState } from "react";
import logo from "../assets/spotby1.png";

function Register() {
  const [naam, setNaam] = useState("");
  const [email, setEmail] = useState("");
  const [wachtwoord, setWachtwoord] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const gebruiker = {
      naam,
      email,
      wachtwoord,
    };

    localStorage.setItem("gebruiker", JSON.stringify(gebruiker));

    alert("Registratie succesvol!");
  };

  return (

    <div className='pageWrapper'>
    <div className='content'>
      <div className='formSection'>
        <h1 className='title'>Registreren!</h1>
        <p className='subtitle'>Vul je details hieronder in</p>

        <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Naam"
          value={naam}
          onChange={(e) => setNaam(e.target.value)}
        />

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Wachtwoord"
          value={wachtwoord}
          onChange={(e) => setWachtwoord(e.target.value)}
        />

        <button type="submit">
          Registreren
        </button>
      </form>
      </div>


      <div className='imageSection'>
          <img src={logo} alt="logo" className="imageBrand" />
        </div>
    </div>
  </div>
  );
}

export default Register;