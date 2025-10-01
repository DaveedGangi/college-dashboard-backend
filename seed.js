const mongoose=require("mongoose");
const dotenv=require("dotenv");
const College=require("./models/College");

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async()=>{
    await College.deleteMany();
    await College.insertMany([
  { name: "ABC Engineering College", location: "Hyderabad", course: "Computer Science", fee: 120000 },
  { name: "XYZ Institute of Technology", location: "Bangalore", course: "Electronics", fee: 100000 },
  { name: "Sunrise Business School", location: "Chennai", course: "MBA", fee: 150000 },
  { name: "Greenfield Medical College", location: "Hyderabad", course: "MBBS", fee: 250000 },
  { name: "Skyline Engineering College", location: "Bangalore", course: "Mechanical", fee: 110000 },
  { name: "Prestige Business Academy", location: "Chennai", course: "MBA", fee: 140000 },
  { name: "TechVille Institute", location: "Hyderabad", course: "Computer Science", fee: 130000 },
  { name: "Future Electronics College", location: "Bangalore", course: "Electronics", fee: 115000 },
  { name: "Sunshine Medical School", location: "Chennai", course: "MBBS", fee: 260000 },
  { name: "Innovate Engineering College", location: "Hyderabad", course: "Civil", fee: 95000 },
  { name: "Global Business School", location: "Bangalore", course: "MBA", fee: 155000 },
  { name: "HealthCare Medical College", location: "Hyderabad", course: "MBBS", fee: 240000 },
  
    ])

    console.log("Seed data inserted");
    process.exit();
}).catch(err=>console.error(err));