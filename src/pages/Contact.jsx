import React from 'react';
import Swal from 'sweetalert2'

function Contact() {

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "3b52c40c-a9a6-484c-8f87-45d34d1bca5c");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      Swal.fire({
        title: "Succes!",
        text: "Message sent succesfully!",
        icon: "success"
      });
    }
  };

    return (
     <section className='contact'>
      <form onSubmit={onSubmit}>
        <h2>Contact Form</h2>
        <div className="input-box">
          <label>Full name</label>
          <input type="text" className="field" placeholder='Enter your name' name='name' required/>
        </div>
        <div className="input-box">
          <label>E-mail adress</label>
          <input type="email" className="field" placeholder='Enter your email' name='email' required/>
        </div>
        <div className="input-box">
          <label>Your message</label>
     <textarea name="message" id="" className="field mess" placeholder='Enter your message' required></textarea>
     <button type="submit">Send message</button>
        </div>
      </form>
     </section>
    );
  }
  
  export default Contact;











































// function Contact() {
//     return (
//       <div>
//         <h1>Contact</h1>
  
//         <form>
//           <input
//             type="text"
//             placeholder="Naam"
//           />
  
//           <input
//             type="email"
//             placeholder="E-mail"
//           />
  
//           <textarea
//             placeholder="Bericht"
//           />
  
//           <button>
//             Versturen
//           </button>
//         </form>
//       </div>
//     );
//   }
  
//   export default Contact;