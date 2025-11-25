import dotenv from "dotenv";
import express, { Request, Response } from "express";

dotenv.config();

const port = process.env.PORT || 3000;
const app = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.status(200).send("Rahmaniar API Connected");
});

app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});
