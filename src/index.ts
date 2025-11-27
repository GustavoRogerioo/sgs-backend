import "reflect-metadata";
import express from "express";
import cors from "cors"; 
import helmet from "helmet";
import dotenv from "dotenv";
import "express-async-errors";
import { AppDataSource } from "./data-source";
import { authRouter } from "./routes/auth";
import { pacientesRouter } from "./routes/pacientes";
import { consultasRouter } from "./routes/consultas";
import { errorHandler } from "./middlewares/error-handler";

dotenv.config();

const PORT = process.env.PORT || 3000;

async function start() {
  await AppDataSource.initialize();
  const app = express();
  app.use(helmet());
  app.use(cors());
  app.use(express.json());

  app.get("/", (req, res) => res.json({ status: "ok" }));

  app.use("/auth", authRouter);
  app.use("/pacientes", pacientesRouter);
  app.use("/consultas", consultasRouter);

  app.use(errorHandler);

  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start:", err);
  process.exit(1);
});
