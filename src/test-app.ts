import "reflect-metadata";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import "express-async-errors";
import { authRouter } from "./routes/auth";
import { pacientesRouter } from "./routes/pacientes";
import { consultasRouter } from "./routes/consultas";
import { errorHandler } from "./middlewares/error-handler";

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ status: "ok" }));

app.use("/auth", authRouter);
app.use("/pacientes", pacientesRouter);
app.use("/consultas", consultasRouter);

app.use(errorHandler);

export default app;
