import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: { type: String, minlength: 5, maxlength: 30, required: true }, // TAREA
    content: { type: String, minlength: 10, required: true },             // TAREA
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    hashtags: [{ type: String, trim: true }],                              // TAREA
    imageUrl: { type: String },                                            // TAREA
    createdAt: { type: Date, default: Date.now },                          // TAREA
    updatedAt: { type: Date }                                              // TAREA
  },
  { versionKey: false }
);

// Actualiza updatedAt automáticamente en updates
postSchema.pre("findOneAndUpdate", function (next) {
  this.set({ updatedAt: new Date() });
  next();
});

export default mongoose.model("Post", postSchema);
