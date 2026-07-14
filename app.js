const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())

app.use(express.json())

mongoose.connect("mongodb://hiba:hiba2004@ac-sdbjr8i-shard-00-00.qlrxeq6.mongodb.net:27017,ac-sdbjr8i-shard-00-01.qlrxeq6.mongodb.net:27017,ac-sdbjr8i-shard-00-02.qlrxeq6.mongodb.net:27017/coursedb?ssl=true&replicaSet=atlas-q5ignz-shard-0&authSource=admin&appName=Cluster0").then(

    () => {
        console.log("MongoDb connected")
    }



).catch(
    (error) => {
        console.log(error)
    }
)
const volunteer = mongoose.model(
  "volunteer",
  new mongoose.Schema({
    volunteer_id: String,
    full_name: String,
    email: String,
    phone: String,
    date_of_birth: String,
    gender: String,
    address: String,
    blood_group: String,
    department: String,
    year_of_study: String,
    camp_name: String,
    hours_completed: String,
    unit_number: String
  })
)
app.post("/add-volunteer", async (req, res) => {
  await volunteer.create(req.body);
  res.json({ status: "success" });
})

app.get("/view-volunteer", async (req, res) => {
  const data = await volunteer.find();
  res.json(data);
});


app.listen(3002, () => {
    console.log("server started")
})