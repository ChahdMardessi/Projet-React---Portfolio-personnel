import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" }); //mettre à jour

  const handleChange = (e) => { //appelée à chaque fois que l’utilisateur modifie un champ
    setForm({ ...form, [e.target.name]: e.target.value }); //gardee les autres champs inchangés
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message envoyé ! ");
    setForm({ name: "", email: "", message: "" }); // reinitialise tous les champs à vide après l’envoie
  };

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h2>Contactez-moi</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Nom"
          value={form.name}
          onChange={handleChange}
          required
        /><br /><br />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        /><br /><br />
        <textarea
          name="message"
          placeholder="Votre message"
          value={form.message}
          onChange={handleChange}
          required
        /><br /><br />
        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
}

export default Contact;
