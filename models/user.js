const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// ✅ FIXED import
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
  },
});

// ✅ Apply plugin correctly
userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);