const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const dns = require("dns");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const connectDB = require("./config/db.js");
const authRouter = require("./routes/authRoute.js");
const productRouter = require("./routes/productRouter.js");
const cartRouter = require("./routes/cartRouter.js");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use('/api/products', productRouter);
app.use('/api/cart', cartRouter);

app.get("/", (req, res) => {
  res.send("Nexora Backend is running");
});


const PORT = process.env.PORT || 6003;

app.listen(PORT, () => {
  connectDB();
  console.log(`Server runs at http://localhost:${PORT}`);
});