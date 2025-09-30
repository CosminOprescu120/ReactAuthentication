const express = require("express");
const cardRoutes = require("./routes/cards");
const authRoutes = require("./routes/authentication");
const cors = require("cors");
const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api/cards", cardRoutes);
app.use("/api/auth", authRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// const salt = bcrypt.genSaltSync(10);
// const hash = bcrypt.hashSync("parola123", salt);
// console.log(hash);
