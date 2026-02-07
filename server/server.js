const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const dotenv = require("dotenv")
const { api, postData } = require("./routing")
const modelsekolah = require("./model/model.js");
const port = 3013

const app = express()
app.use(express.json())
app.use(cors())

dotenv.config()

const dbPass = process.env.DB_PASSWORD
const dbUser = process.env.DB_USERNAME

try {
    mongoose.connect(`mongodb+srv://${dbUser}:${dbPass}@cluster0.kvl3gwe.mongodb.net/test`)
    console.log("mongoose conected")
}catch (err) {
    console.log(err)
}

app.get("/api", (req, res) => api(req ,res))
app.post("/post-data", (req,res) => postData(req, res))

app.listen(port,() => {
    console.log("server listen on port" + port)
})



