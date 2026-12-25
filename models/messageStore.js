import { randomUUID } from "node:crypto";

const messages = [
    {
        id: randomUUID(),
        text: "Hi there!",
        user: "Amando",
        added: new Date()
    },
    {
        id: randomUUID(),
        text: "Hello World!",
        user: "Charles",
        added: new Date()
    }
];

export function getMessages() {
    return [...messages];
}

export function getMessagesByUser(user) {
    return messages.filter((message) => message.user === user);
}

export function createMessage({ user, text }) {
    const message = {
        id: randomUUID(),
        text,
        user,
        added: new Date()
    };

    messages.push(message);
    return message;
}
