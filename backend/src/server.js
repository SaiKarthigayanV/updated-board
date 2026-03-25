import express from "express";
import notesroutes from "./routes/notesroutes.js";
import { connectDB } from "../config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT

 app.use(cors({
    origin: "http://localhost:5173",
 }));
app.use(express.json());
 // it is a middleware that parses the json bodies, basically this middleware allows you to access the req.body
 app.use(rateLimiter);


app.use("/api/notes", notesroutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server started on PORT:", PORT);
    })
});