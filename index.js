const mongoose = require("mongoose");
main()
    .then((res) => {
        console.log("success");
    })
    .catch((err) => console.log(err));
async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
});

const User = mongoose.model("user", userSchema);

// const user1 = new User({
//     name: "Vinit",
//     email: "xyz@gmail.com",
//     age: 19,
// });

// user1.save()//returns a promise
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     })


//  User.insertMany([
//     {name:"Tony",email:"ironman@mail.com",age:50},
//     {name:"Peter",email:"spiderman@mail.com",age:17},
//     {name:"Odinson",email:"thor@mail.com",age:1500},
//  ]).then((res)=>{
//     console.log(res);
//  })
//  .catch((err)=>{
//     console.log(err);
//  })

 User.find({age:{$gt:47}})//this returns a query which is thenable
 .then((res)=>{
    console.log(res[0].name);
    console.log(res[1].name);
 })
 .catch((e)=>{
    console.log(e);
 })

 User.findById("68b49d4ebd6fa214adb53eb4")
 .then((data)=>{
    console.log(data.name);
 })
 .catch((e)=>{
    console.log(e);
 })

 User.updateMany({age:{$gt:40}},{email:"oldman@gmail.com"}).then((r)=>{//this do not return actual updated data
    console.log(r);
 }).catch((e)=>{
    console.log(e);
 });//we can similarly use model.updateOne()

 //To get actaul updated data we have two more method model.findOneAndUpdate() and model.findByIdAndUpdate()
User.findOneAndUpdate({name:"Peter"},{email:"peterparker@mail.com"},{new:true}).then((r)=>{//this do not return actual updated data
    console.log(r);
 }).catch((e)=>{
    console.log(e);
 });

 User.findByIdAndUpdate("68b49d4ebd6fa214adb53eb4",{email:"vinitdpatil1936@mail.com"},{new:true}).then((r)=>{//this do not return actual updated data
    console.log(r);
 }).catch((e)=>{
    console.log(e);
 });

 //Delete
 User.deleteMany({email:"oldman@gmail.com"}).then((r)=>{
    console.log(r);
 }).catch((e)=>{
    console.log(e);
 });
//Similarly we have these functions as well
//  User.deleteOne()
//To get actual deleted data as response
//  User.findByIdAndDelete() 
//  User.findOneAndDelete()