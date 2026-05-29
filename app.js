require("dotenv").config();

const express = require("express");
const app = express();

app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api", require("./routes/dashboard"));

app.listen(3000, () => {
  console.log("Servidor corriendo");
});
