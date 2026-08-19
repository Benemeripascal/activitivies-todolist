const mongoose = require("mongoose");
const schema = mongoose.Schema;
const users = new schema(
  {
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    
  },
  { timestamps: true },
);
const newuser = mongoose.model("newuser", users);
module.exports = newuser;
