import Note from "../models/Note.js";

export async function getAllNotess(req, res) {
    try {
        const notes = await Note.find().sort({ createdAt: -1 }); //newest first.
        res.status(200).json(notes)
    } catch (error) {
        console.error("Error in getAllNotes Controller", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function getNotesById(req, res){
    try {
        const noteid = await Note.findById(req.params.id);
        res.status(200).json(noteid);
    } catch (error) {
        console.error("Error in getNoteById Controller", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function createNotes(req, res) {
    try {
        const { title, description } = req.body;
        const newNote = new Note({ title, description })

        await newNote.save()
        res.status(201).json({ newNote })
    } catch (error) {
        console.error("Error in createNotes Controller", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function editNotes(req, res) {
    try {
        const { title, description } = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, { title, description }, { new: true });
        if (!updatedNote) return res.status(404).json({ message: "Note Not Found" });
        res.status(200).json({ updatedNote });
    } catch (error) {
        console.error("Error in updateNotes Controller", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function deleteNotes(req, res) {
    try {
        const { title, description } = req.body;
        await Note.findByIdAndDelete(req.params.id, { title, description }, { new: true });
        res.status(200).json({ message: "Note Deleted Successfully" });
    } catch (error) {
        console.error("Error in deleteNotes Controller", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}