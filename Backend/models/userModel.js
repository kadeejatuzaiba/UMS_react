import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },

    password: {
        type: String,
        required: true,
        select: false, 
    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
    },

    personalInfo:{
        type:String,
        default:""
    },

    profileImage: {
        type: String, 
        default: "",
    },

    isActive: {
        type: Boolean,
        default: true,
    },
},
    { timestamps: true }
);

export const User = mongoose.model("User",userSchema);