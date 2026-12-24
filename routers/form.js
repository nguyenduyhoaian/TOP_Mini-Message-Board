import { Router } from "express";


const router = Router()

router.get("/",(req,res)=>{
    res.render("../views/form.ejs",{title:"Form"})
})

router.post("/",(req,res)=>{
    console.log(req.body)
    res.redirect("/")
})


export default router