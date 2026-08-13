import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());


app.get("/", (req, res) => {
  res.send("Hello World! Data is being fetched from the backend.");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});