"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
exports.login = login;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const data_source_1 = require("../data-source");
const Usuario_1 = require("../entities/Usuario");
const repo = () => data_source_1.AppDataSource.getRepository(Usuario_1.Usuario);
async function register(req, res) {
    const { email, senha, role } = req.body;
    if (!email || !senha)
        return res.status(400).json({ message: "email and senha required" });
    const exists = await repo().findOneBy({ email });
    if (exists)
        return res.status(409).json({ message: "email already exists" });
    const hash = await bcrypt_1.default.hash(senha, 10);
    const user = repo().create({ email, senhaHash: hash, role: role || "patient" });
    await repo().save(user);
    return res.status(201).json({ id: user.id, email: user.email });
}
async function login(req, res) {
    const { email, senha } = req.body;
    if (!email || !senha)
        return res.status(400).json({ message: "email and senha required" });
    const user = await repo().findOneBy({ email });
    if (!user)
        return res.status(401).json({ message: "invalid credentials" });
    const ok = await bcrypt_1.default.compare(senha, user.senhaHash);
    if (!ok)
        return res.status(401).json({ message: "invalid credentials" });
    const jwtSecret = process.env.JWT_SECRET || "change_me";
    const token = jsonwebtoken_1.default.sign({ sub: user.id, role: user.role }, jwtSecret, { expiresIn: "1h" });
    return res.json({ accessToken: token });
}
