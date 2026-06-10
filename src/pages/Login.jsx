import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/spotby.png";



function Login() {
  const [email, setEmail] = useState("");
  const [wachtwoord, setWachtwoord] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const opgeslagenGebruiker = JSON.parse(
      localStorage.getItem("gebruiker")
    );

    if (!opgeslagenGebruiker) {
      alert("Er is nog geen gebruiker geregistreerd.");
      return;
    }

    if (
      opgeslagenGebruiker.email === email &&
      opgeslagenGebruiker.wachtwoord === wachtwoord
    ) {
      localStorage.setItem("isLoggedIn", "true");

      localStorage.setItem(
        "ingelogdeGebruiker",
        JSON.stringify(opgeslagenGebruiker)
      );

      alert("Succesvol ingelogd!");

      navigate("/");
      window.location.reload();
    } else {
      alert("Onjuist e-mailadres of wachtwoord.");
    }
  };

return (
  <div className='pageWrapper'>
    <div className='content'>
      <div className='formSection'>
        <h1 className='title'>Welkom terug!</h1>
        <p className='subtitle'>Vul je details hieronder in</p>

        <form onSubmit={handleSubmit}>
          <label className='styles.label'>E-mail</label>
          <input
            className='styles.input'
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className='label'>Wachtwoord</label>
          <input
            className='styles.input'
            type="password"
            value={wachtwoord}
            onChange={(e) => setWachtwoord(e.target.value)}
          />

          <button className='submitButton' type="submit">
            Log in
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

export default Login;