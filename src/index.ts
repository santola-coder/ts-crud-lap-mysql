import express from "express";
import type { Request, Response } from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

// Route
app.get("/", (req: Request, res: Response) => {
  const Users = [{
    id: 1,
    name: "san tola",
    age: 21,
    email: "santola12@gmail.com"

  }]
  res.json({
    result: true,
    data: Users
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
