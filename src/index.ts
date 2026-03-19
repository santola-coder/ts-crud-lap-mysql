import express from "express";
import type { Request, Response } from "express";
import fs from "fs";

const app = express();
const PORT = 3000;

app.use(express.json());

// =======================
// User Model
// =======================
type User = {
  id: number;
  name: string;
  age: number;
  email: string;
};

// =======================
// File Path
// =======================
const FILE_PATH = "users.json";

// =======================
// Load Users from File
// =======================
function loadUsersFromFile(): User[] {
  try {
    if (!fs.existsSync(FILE_PATH)) return [];

    const data = fs.readFileSync(FILE_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error loading users:", error);
    return [];
  }
}

// =======================
// Save Users to File
// =======================
function saveUsersToFile(users: User[]): void {
  try {
    fs.writeFileSync(FILE_PATH, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error("Error saving users:", error);
  }
}

// =======================
// In-memory data
// =======================
let users: User[] = loadUsersFromFile();

// =======================
// GET all users
// =======================
app.get("/users", (req: Request, res: Response) => {
  if (users.length === 0) {
    return res.status(404).json({
      result: false,
      message: "No users found",
    });
  }

  res.json({
    result: true,
    data: users,
  });
});

// =======================
// POST create user
// =======================
app.post("/users", (req: Request, res: Response) => {
  const { name, age, email } = req.body;

  // Validation
  if (!name || !age || !email) {
    return res.status(400).json({
      result: false,
      message: "Name, age, and email are required",
    });
  }


  const maxId = users.length > 0 ? Math.max(...users.map(u => u.id)) : 0;
  // Generated ID safely

  const newUser: User = {
    id: maxId + 1,
    name,
    age,
    email,
  };

  
  users.push(newUser);
  saveUsersToFile(users);

  res.status(201).json({
    result: true,
    message: "User added successfully",
    data: newUser,
  });
});

// =======================
// Server
// =======================
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});