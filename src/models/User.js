import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    lastName: { type: String, trim: true },
    email: { type: String, unique: true, required: true, lowercase: true, trim: true },
    age: { type: Number, min: 18, required: true },          // TAREA
    phoneNumber: { type: String },                           // TAREA
    password: { type: String, minlength: 8, required: true },// TAREA
    createdAt: { type: Date, default: Date.now }             // TAREA
  },
  { versionKey: false }
);

export default mongoose.model("User", userSchema);
