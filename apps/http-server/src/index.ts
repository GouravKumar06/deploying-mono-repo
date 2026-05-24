import express, { Request, Response } from "express";
import {prismaClient} from "@repo/database/client";

const app = express();

const PORT = 8000;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Server is running 🚀",
  });
});

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "OK",
  });
});

app.post("/user", (req: Request, res: Response) => {
  const body = req.body;

  res.status(201).json({
    message: "User created successfully",
    data: body,
  });
});


app.post('/signup', async (req: Request, res: Response) => {
  const { username, password } = req.body;

  try {
    const newUser = await prismaClient.user.create({
      data: {
        username,
        password,
      },
    });
    res.status(201).json({
      message: "User created successfully",
      data: newUser,
    });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({
        message: "Internal server error",
    });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
