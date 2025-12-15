import dotenv from "dotenv";
import express from "express";
dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.get("/", (req, res) => {
  res.send("hello node");
});
import router from "./router/index.js";
app.use(router);

const port = process.env.PORT;
app.listen(port, () => {
  console.log("server is running on port", port);
});
