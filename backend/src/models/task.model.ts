import mongoose, {Document, Schema} from "mongoose";

export interface ITask extends Document {
    title: string,
    description: string,
    status: string,
    userId: mongoose.Schema.Types.ObjectId
}

const taskSchema : Schema<ITask> = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true
    },   
    userId: {
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
}, {timestamps: true})

const Task = mongoose.model<ITask>("Task", taskSchema);

export default Task;