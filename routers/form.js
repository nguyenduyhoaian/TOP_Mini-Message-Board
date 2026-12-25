import { Router } from "express";
import {
    addNewMessage,
    showNewMessageForm
} from "../controllers/messageController.js";

const router = Router()

router.get("/", showNewMessageForm);
router.post("/", addNewMessage);

export default router