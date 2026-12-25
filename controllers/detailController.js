import { getMessagesByUser } from "../models/messageStore.js";

export function showMessagesByUser(req, res) {
    const messages = getMessagesByUser(req.params.user);
    return res.render("detail", { messages });
}