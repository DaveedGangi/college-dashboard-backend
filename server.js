const express=require("express");
const cors=require("cors");
const dotenv=require("dotenv");
const mongoose=require("mongoose");
const Review = require("./models/Review");
const Favorite = require("./models/Favorite");
const College = require("./models/College");

dotenv.config();
const app=express();
app.use(cors());

app.use(express.json());

mongoose.connect(process.env.MONGO_URI).then(()=>console.log("connected")).catch(err=>console.error(err));



// colleges finding 

app.get("/colleges",async(req,res)=>{

    try{
        const{search,location,minFee,maxFee,sort,course}=req.query;
        const filter={};
        if(search) filter.name={$regex:search,$options:"i"};
        if(course) filter.course=course;
        if(location) filter.location=location;
        if(minFee&&maxFee) filter.fee={$gte:Number(minFee),$lte:Number(maxFee)};

        let query=College.find(filter);
        if(sort==="minToHigh") query=query.sort({fee:1});
        if(sort==="maxToLow") query=query.sort({fee:-1});

        const colleges=await query;
        res.json(colleges);


    }
    catch(err){
        res.status(500).json({message:err.message});
    }
})

// based on id 
app.get("/colleges/:id", async(req,res)=>{
    try{
        const fetching=await College.findById(req.params.id);
        res.json(fetching);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
})




// post review 
app.post("/reviews",async(req,res)=>{
    try{
        const review=new Review(req.body);
        await review.save();
        res.json(review);
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
});

// get review 
app.get("/reviews",async(req,res)=>{
    try{
        const gettingReview=await Review.find().populate("collegeId");
        res.json(gettingReview);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
})


// post favorite 
app.post("/favorites",async(req,res)=>{
    try{
        const savingFavourite=new Favorite(req.body);
        await savingFavourite.save();
        res.json(savingFavourite);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
})
// delete favorite 
app.delete("/favorites/:id",async(req,res)=>{
    try{
        await Favorite.findByIdAndDelete(req.params.id)
        res.json({message:"Removed successfully"})
    }
    catch(err){
        res.status(500).json({message:err.message})
    }
})

// get favorite 
app.get("/favorites",async(req,res)=>{
    try{
        const gettingFavorites= await Favorite.find().populate("collegeId");
        res.json(gettingFavorites);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
})
const PORT=process.env.PORT || 5000;
app.listen(PORT,()=>console.log(`PORT is connected ${PORT}`))
