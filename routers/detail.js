import { Router } from "express";
import { showMessagesByUser } from "../controllers/detailController.js";

const router = Router();

router.get("/:user", showMessagesByUser);

export { router }