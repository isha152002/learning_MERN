import express from "express"
import notesRoutes from "./routes/notesRoutes.js";
import {connectDB} from "./config/db.js"
import dotenv from "dotenv"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001 



//What is an endpoint?
//An endpoint is a combination of a URL + HTTP method that lets the client interact with a specific resource.

connectDB();

//middleware
app.use(express.json())

app.use("/api/notes", notesRoutes);

app.listen(PORT, () => {
    console.log("server STARTED ON PORT:",PORT);
    
});

//mongodb+srv://ishajain152002_db_user:h6I1SOD2tLmWwP0d@cluster0.805kbt5.mongodb.net/?appName=Cluster0