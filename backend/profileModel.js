import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
    _id:{type:Number, required:true},
    name:{type:String}
})

const profileModel = mongoose.models.profiles || mongoose.model("profiles", profileSchema)

export default profileModel
