require("dotenv").config()
const express = require("express")


const ejs = require("ejs")

const bcrypt = require("bcrypt")

const morgan = require("morgan")

const db = require("./config/db")

const User = require("./models/UserModel")

const app = express()



app.use(express.json());

app.use(express.urlencoded({ extended: true }))

app.use(morgan('dev'))


app.set("view engine", "ejs")




const islogged = false





const auth = (req,res,next)=>
{
    if(islogged){
        next()
    }else{
    res.send("Access Denied")
    }

}


app.get("/hello",auth,(req,res)=>
{
    res.send("hello")
})




app.get("/", (req, res) => {

        res.send("home page")

})



app.get("/signup", (req, res) => {
    res.render("signup")
})



app.get("/login", (req, res) => {
    res.render("login")
})




app.post("/signup", async (req, res) => {

    const { name, email, password } = req.body

        const existingUser = await User.findOne({ email })

        if(existingUser){
            return res.send("User already exists")
        }
        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        })

        await newUser.save()

        res.redirect("/login")

})



app.post("/login", async (req, res) => {

    const { email, password } = req.body


        const user = await User.findOne({ email })

        if(!user){
            return res.send("User not found")
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch){
            return res.send("Invalid password")
        }
        res.render("home")

})


app.listen(process.env.PORT)

