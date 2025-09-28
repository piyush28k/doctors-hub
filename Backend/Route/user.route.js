import express from "express";
import { getUser } from "../Controller/user.controller.js";
import { createUser } from "../Controller/user.controller.js";
import { login } from "../Controller/user.controller.js";

const router = express.Router();

router.get("/", getUser);
router.post("/create", createUser);
router.post("/login", login);

export default router;

