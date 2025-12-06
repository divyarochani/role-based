const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const PORT = 5000
const fileupload = require("express-fileupload");
const superAdminRoutes = require("./routes/superAdminRoute")
const clientsRoute = require("./routes/clientsRoute")
const userRoute = require("./routes/userRoute")
const classRoute = require("./routes/classRoute")
const courseRoute = require("./routes/courseRoute")
const batchRoute = require("./routes/batchRoute")

mongoose.connect("mongodb://localhost:27017/role-based");
const app = express()


const corsOptions = {
  origin: ["http://localhost:5173", "http://localhost:5174"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(fileupload());
app.use(express.json())

app.use("/super-admin",superAdminRoutes)
app.use("/clients",clientsRoute)
app.use("/users",userRoute)
console.log("✅ /users route mounted");
app.use("/classes",classRoute)
app.use("/courses",courseRoute)
app.use("/batches",batchRoute)

app.get("/test", (req, res) => {
  res.send("User route is working");
});

app.listen(PORT,()=>{
    console.log(`Server is running on this port - ${PORT}`)
})