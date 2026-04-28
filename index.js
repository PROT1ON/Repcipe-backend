import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/connectionDb.js"
import  recipeRoutes  from "./routes/Recipe/index.js"
const app = express()

const PORT = process.env.PORT || 3000
dotenv.config()
connectDB()

console.log("MONGO URI:", process.env.MONGO_URI);
//Routes
app.use("/recipe", recipeRoutes)

app.listen(PORT , () => {
    console.log(`App is listening at port:  ${PORT}`)
})