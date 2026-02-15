import express from 'express'
import dotenv from 'dotenv'

dotenv.config()
const app = express()
app.use(express.json())
const PORT = process.env.PORT || 3001

app.get("/", (req,res) =>{
    res.json({
        msg:"Hello from express server"
    })
})

app.listen(PORT, () =>{
    console.log(`Server is listening on port ${PORT}`)
})