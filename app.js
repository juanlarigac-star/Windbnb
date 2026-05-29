require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

// Habilitar CORS
app.use(cors());

app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api", require("./routes/dashboard"));

app.listen(3000, () => {
  console.log("Servidor corriendo");
});