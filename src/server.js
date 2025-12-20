import express from "express";
import { serverLogger } from "./middleware/middleware.js";
import router from "./routes/test.routes.js";
import movieRoute from "./routes/movies-routes.js";
const app = express();

app.use(cors())
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if(req.method === "OPTIONS") return res.sendStatus(204);
  next();
})

let name = "Dawid";
app.use(express.json());
app.use(serverLogger);

app.get("/", (req, res) => {
  res.send(`Hello ${name}`);
});

app.use("/", router);
app.use("/", movieRoute);

app.listen(3000, () => {
  console.log("Server run on http://localhost:3000");
});
