const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb+srv://pritamagup2004_db_user:IvS9A1Y3Q9HsaGTi@cluster0.oyjljqf.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Connected ✔"))
.catch((err) => console.log(err));

// Home route
app.get("/", (req, res) => {
  res.send("Women Safety Backend Running 🚀");
});

// SOS API
app.post("/sos", (req, res) => {
  const { latitude, longitude, contacts, mapLink } = req.body;

  console.log("🚨 SOS RECEIVED");
  console.log("Latitude:", latitude);
  console.log("Longitude:", longitude);
  console.log("Contacts:", contacts);
  console.log("MapLink:", mapLink);

  res.json({ message: "SOS Sent Successfully 🚀" });
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});