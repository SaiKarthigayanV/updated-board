import express from "express"
import { createNotes, deleteNotes, editNotes, getAllNotess, getNotesById } from "../controllers/notesControllers.js";

const router = express.Router();

router.get("/", getAllNotess);

router.get("/:id", getNotesById);

router.post("/", createNotes);

router.put("/:id", editNotes);

router.delete("/:id", deleteNotes);

export default router;