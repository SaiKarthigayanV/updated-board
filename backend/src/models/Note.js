import mongoose, { Mongoose } from "mongoose";

const noteSchema  = new mongoose.Schema({
    title: {
        type:String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
},
{ timestamps: true } // it will give the time created and if you are updates them ot will also give that updated time automaticallly.
)

const Note = mongoose.model("Note", noteSchema);

export default Note