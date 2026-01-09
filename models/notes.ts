import { Schema, model, models } from "mongoose";


export interface Note {
  title: string;
  description: string;
}

const noteSchema = new Schema<Note>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default models.Note || model<Note>("Note", noteSchema);
