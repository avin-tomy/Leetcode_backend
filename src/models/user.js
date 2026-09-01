const mongoose = require('mongoose');
const { Schema } = mongoose;

userSchema = new Schema({
    firstName:{
        type:String,
        required:true,
        minLength:3,
        maxLength:20,
    },
    lastName:{
        type:String,
        minLength:3,
        maxLength:20,
    },
    emailId:{
        type:String,
        required:true,
        unique:true,
        trim:true,
    },
    password:{
        type:String,
        required:true,
    },
    userType:{
        type:String,
        required:true,
        enum:['user','admin'],
        default:'user',
    },
    problemsSolved:{
        type:[{
            type:Schema.Types.ObjectId,
            ref:'problem',
        }],
    },
},{
    timestamps:true,
});

userSchema.post('findOneAndDelete',async(user)=>{
try{
    await mongoose.model('submission').deleteMany({userId:user._id});
}
catch(err){
    console.log("Error: "+err);
}

})

const User = mongoose.model('user',userSchema);

module.exports = User;