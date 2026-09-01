const mongoose = require('mongoose');
const { Schema } = mongoose;

const problemSchema = new Schema({
    tittle:{
        type:String,
        required:true,
    },
    difficulty:{
        type:String,
        required:true,
        enum:['easy','medium','hard'],
    },
    description:{
        type:String,
        required:true,
    },
    visibleTestCases:[{
        input:{
            type:String,
            required:true,
        },
        output:{
            type:String,
            required:true,
        },
        explanation:{
            type:String,
        },
    }],
    hiddenTestCases:[{
        input:{
            type:String,
            required:true,
        },
        output:{
            type:String,
            required:true,
        },
    }],
    topic:{
        type:String,
        required:true,
        enum:['array','linkedList','graph','dp'],
    },
    initialCode:[{
        language:{
            type:String,
            required:true,
        },
        templateCode:{
            type:String,
            required:true,
        },
    }],
    referenceSolution:[{
        language:{
            type:String,
            required:true,
        },
        completeCode:{
            type:String,
            required:true,
        },
    }],
    problemCreator:{
        type:Schema.Types.ObjectId,
        ref:'user',
        required:true,
    },
},{
    timestamps:true,
});

const Problem = mongoose.model('problem',problemSchema);

module.exports = Problem;

