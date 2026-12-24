import express from "express";
import { loadEnvFile } from "node:process"
loadEnvFile();
import newRoute from "./routers/form.js"

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];


const app = express()
app.set("views","./views")
app.set("view engine","ejs")
app.use(express.static("./views"))
app.use("/new",newRoute)

app.get("/", (req, res) => {
    res.render("index.ejs",{title: "Mini Messageboard",messages:messages})
})

const PORT = process.env.PORT || 3000
app.listen(PORT, (error) => {
    if (error) console.log(error)
console.log(`Server start on port:${PORT}`)
})
