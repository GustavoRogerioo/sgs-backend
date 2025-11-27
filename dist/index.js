"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const dotenv_1 = __importDefault(require("dotenv"));
require("express-async-errors");
const data_source_1 = require("./data-source");
const auth_1 = require("./routes/auth");
const pacientes_1 = require("./routes/pacientes");
const consultas_1 = require("./routes/consultas");
const error_handler_1 = require("./middlewares/error-handler");
dotenv_1.default.config();
const PORT = process.env.PORT || 3000;
async function start() {
    await data_source_1.AppDataSource.initialize();
    const app = (0, express_1.default)();
    app.use((0, helmet_1.default)());
    app.use((0, cors_1.default)());
    app.use(express_1.default.json());
    app.get("/", (req, res) => res.json({ status: "ok" }));
    app.use("/auth", auth_1.authRouter);
    app.use("/pacientes", pacientes_1.pacientesRouter);
    app.use("/consultas", consultas_1.consultasRouter);
    app.use(error_handler_1.errorHandler);
    app.listen(PORT, () => {
        console.log(`Server listening on port ${PORT}`);
    });
}
start().catch((err) => {
    console.error("Failed to start:", err);
    process.exit(1);
});
