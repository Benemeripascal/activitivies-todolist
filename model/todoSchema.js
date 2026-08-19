const mongoose = require("mongoose");
const schema = mongoose.Schema;
const todolistSchema = new schema(
  {
    title: {
      type: String,
      required: true,
    },
    isComplated: {
      type: Boolean,
      default: false,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "newuser",
      required:true,
    },
  },
  { timestamps: true },
);
const todolist = mongoose.model("todolist", todolistSchema);
module.exports = todolist;
