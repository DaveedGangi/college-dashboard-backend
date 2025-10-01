const mongoose=require("mongoose");


const FavouriteSchema=new mongoose.Schema({
    collegeId:{type:mongoose.Schema.Types.ObjectId,ref:"College"}
});

module.exports=mongoose.model("Favorite",FavouriteSchema);