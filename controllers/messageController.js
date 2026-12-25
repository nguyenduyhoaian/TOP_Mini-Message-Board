import { createMessage, getMessages } from "../models/messageStore.js";

export function showMessageBoard(req, res) {
    return res.render("index", {
        title: "Mini Messageboard",
        messages: getMessages()
    });
}

export function showNewMessageForm(req, res) {
    return res.render("form", {
        title: "Form",
        values: { user: "", msg: "" }
    });
}

export function addNewMessage(req, res) {
    const user = typeof req.body?.user === "string" ? req.body.user.trim() : "";
    const text = typeof req.body?.msg === "string" ? req.body.msg.trim() : "";

    if (!user || !text) {
        return res.status(400).render("form", {
            title: "Form",
            error: "User name and message are required.",
            values: { user, msg: text }
        });
    }

    createMessage({ user, text });
    return res.redirect(303, "/");
}