const mongoose = require("mongoose");

const { Schema } = mongoose;

const resumeSchema = new Schema({
    userId: {
        type:String,
        required:true
    },
    question: {
        type: String,
        required:true
    },
    data: {
        type: Object,
        required:true
    }
})

module.exports = mongoose.model('Resume', resumeSchema);