const mongoose = require("mongoose");
const Counter = require("./counter.model");

const bookSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      unique: true
    },
    title: {
      type: String,
      required: true
    },
    author: {
      type: String,
      required: true
    },
    genre: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    inStock: {
      type: Boolean,
      required: true
    }
  },
  {
    versionKey: false,   
    timestamps: false    
  }
);


bookSchema.pre("save", async function () {
  if (this.id) return;

  const counter = await Counter.findOneAndUpdate(
    { name: "book" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  this.id = counter.seq;
});

module.exports = mongoose.model("Book", bookSchema);
