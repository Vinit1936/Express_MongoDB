const mongoose = require("mongoose");
main()
    .then((res) => {
        console.log("success");
    })
    .catch((err) => console.log(err));
async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/amazon");
}
//Schema Types
const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        maxLength:[25,"too big name"],//here this statement is the error which should be displayed if not followed
    },//just we have to write(err.error.title.properties.message)
    author:{
        type:String
    },
    price:{
        type:Number,
        min:[0,"price can be negative"],//here this statement is the error which should be displayed if not followed
    },
    discount:{
        type:Number,
        default:50
    },
    category:{
        type:String,
        enum:["fiction","non-fiction"]
    }
});

//for any updation meathod, we have to write {runValidator:true} to let it follow the rules, otherwise it will bypass 
//the rules
//for eg we have set minimum price to be 0 so no negative numbers, but update dont follow it to make it  follow we have to write this statemnt 
