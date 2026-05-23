const mongoose = require("mongoose")
require("dotenv").config()

const connection = mongoose.connect(process.env.DB_URL).then(()=>{
    console.log("DB connection Successfull")
}
)
module.exports = connection