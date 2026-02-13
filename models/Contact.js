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


const Contact = mongoose.model("contact", ContactSchema)

module.exports = ContactSchema;
