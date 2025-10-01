const mongoose=require("mongoose");


const ReviewSchema=new mongoose.Schema({
    collegeId:{type:mongoose.Schema.Types.ObjectId,ref:"College"},
    rating:Number,
    comment:String
})

module.exports=mongoose.model("Review",ReviewSchema);