const mongoose = require("mongoose");
const ContactSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },

    phones: [String],


    socialMedia: {
        twitter: String,
        linkedin: String
    }


}, { timestamps: true })


const Contact = mongoose.model("Todo", ContactSchema)
module.exports = ContactSchema;