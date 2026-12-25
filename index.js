import express from "express";
import { loadEnvFile } from "node:process"
try {
    loadEnvFile();
}catch(error){
    console.log(".env file not found")
}
import newRoute from "./routers/form.js"
import { router } from "./routers/detail.js"
import { showMessageBoard } from "./controllers/messageController.js"

const app = express()
app.set("views", "./views")
app.set("view engine", "ejs")
app.use(express.static("./views"))
app.use(express.urlencoded({ extended: true }))
app.use("/new", newRoute)
app.use("/detail", router)

app.get("/", showMessageBoard)
const PORT = process.env.PORT || 3000
app.listen(PORT, (error) => {
    if (error) console.log(error)
    console.log(`Server start on port:${PORT}`)
})