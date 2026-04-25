
import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [contacts, setContacts] = useState([]);

  // Add contact
  const addContact = () => {
    if (!name || !phone) {
      alert("Fill all fields ❌");
      return;
    }

    const newContact = {
      name: name.trim(),
      phone: phone.trim()
    };

    setContacts([...contacts, newContact]);

    setName("");
    setPhone("");
  };

  // SOS function
  const sendSOS = () => {
  if (!navigator.geolocation) {
    alert("Location not supported ❌");
    return;
  }

  navigator.geolocation.getCurrentPosition(async (pos) => {
    const latitude = pos.coords.latitude;
    const longitude = pos.coords.longitude;

    const googleMapsLink =
      `https://www.google.com/maps?q=${latitude},${longitude}`;

    try {
      const res = await fetch("http://localhost:5000/sos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          latitude,
          longitude,
          contacts,
          mapLink: googleMapsLink
        })
      });

      const data = await res.json();
      alert(data.message);

    } catch (error) {
      console.log(error);
      alert("Backend error ❌");
    }
  });
};
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🚨 Women Safety App</h1>

      <h3>Add Emergency Contact</h3>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <br /><br />

      <button onClick={addContact}>Add Contact</button>

      <h3>Saved Contacts</h3>

      {contacts.length === 0 && <p>No contacts added</p>}

      {contacts.map((c, index) => (
        <div key={index}>
          {c.name} - {c.phone}
        </div>
      ))}

      <br /><br />

      <button
        onClick={sendSOS}
        style={{
          padding: "20px 40px",
          backgroundColor: "red",
          color: "white",
          fontSize: "18px",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer"
        }}
      >
        🚨 SOS ALERT
      </button>
    </div>
  );
}

export default App;