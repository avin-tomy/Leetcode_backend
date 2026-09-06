const { getLanguageId,submitBatch,getBatchResult } = require('../utils/userProblemUtils');
const Problem = require('../models/problem');
const User = require('../models/user');
const Submission = require('../models/submission');
const SolutionVideo = require('../models/solutionVideo');

const createProblem = async(req,res)=>{
try{
    const { tittle,difficulty,description,visibleTestCases,
    hiddenTestCases,topic,initialCode,referenceSolution } = req.body;

    const submissions = [];

    for(const obj of referenceSolution){

        const {language,completeCode} = obj;

        const language_id = getLanguageId(language);

        visibleTestCases.forEach((obj)=>{
            const {input,output} = obj;
            const batchItem = {
                language_id:language_id,
                source_code:completeCode,
                stdin:input,
                expected_output:output,
            }
            submissions.push(batchItem);
        })

        hiddenTestCases.forEach((obj)=>{
            const {input,output} = obj;
            const batchItem = {
                language_id:language_id,
                source_code:completeCode,
                stdin:input,
                expected_output:output,
            }
            submissions.push(batchItem);
        })
    }
        
    const batchTokens = await submitBatch(submissions);
    
    const tokens = batchTokens.map((obj)=>obj.token);

    const batchResult = await getBatchResult(tokens);

    const isResultGood = batchResult.every((obj)=>obj.status_id==3);

    if(!isResultGood){
        res.status(200).json({
            error:true,
            message:'Problem not created. There is some problem with the referance solution or test cases.'
        });
        return;
    }
    
    const newProblem = await Problem.create({
        tittle,
        difficulty,
        description,
        visibleTestCases,
        hiddenTestCases,
        topic,
        initialCode,
        referenceSolution,
        problemCreator:req.result._id,
    });

    res.status(201).json({
        error:false,
        message:'Problem created successfully'
    });

}
catch(err){
    res.status(400).send('Error: '+err);
}

}

const updateProblem = async(req,res)=>{
try{
    const problemId = req.params.id;
    if(!problemId){
        res.status(400).send('Problem Id is missing');
        return;
    }

    const problem = await Problem.findById(problemId);
    if(!problem){
        res.status(400).send('Problem is not found');
        return;
    }

    const { tittle,difficulty,description,visibleTestCases,
    hiddenTestCases,topic,initialCode,referenceSolution } = req.body;

    const submissions = [];

    for(const obj of referenceSolution){

        const {language,completeCode} = obj;

        const language_id = getLanguageId(language);

        visibleTestCases.forEach((obj)=>{
            const {input,output} = obj;
            const batchItem = {
                language_id:language_id,
                source_code:completeCode,
                stdin:input,
                expected_output:output,
            }
            submissions.push(batchItem);
        })

        hiddenTestCases.forEach((obj)=>{
            const {input,output} = obj;
            const batchItem = {
                language_id:language_id,
                source_code:completeCode,
                stdin:input,
                expected_output:output,
            }
            submissions.push(batchItem);
        })
    }

    const batchTokens = await submitBatch(submissions);
    
    const tokens = batchTokens.map((obj)=>obj.token);

    const batchResult = await getBatchResult(tokens);

    const isResultGood = batchResult.every((obj)=>obj.status_id==3);

    if(!isResultGood){
        res.status(200).json({
            error:true,
            message:'Problem not updated. There is some problem with the referance solution or test cases.'
        });
        return;
    }

    const updatedProblem = await Problem.findByIdAndUpdate(problemId,{
        tittle,
        difficulty,
        description,
        visibleTestCases,
        hiddenTestCases,
        topic,
        initialCode,
        referenceSolution,
    },{runValidators:true,new:true})

    res.status(201).json({
        error:false,
        message:'Problem updated successfully'
    });

}
catch(err){
    res.status(500).send('Error: '+err);
}

}

const deleteProblem = async(req,res)=>{
try{
    const problemId = req.params.id;
    if(!problemId){
        res.status(400).send('Problem Id is missing');
        return;
    }

    const deletedProblem = await Problem.findByIdAndDelete(problemId);
    if(!deletedProblem){
        res.status(400).send('Problem is not found');
        return;
    }

    res.status(201).send(deletedProblem);

}
catch(err){
    res.status(500).send('Error: '+err);
}

}

const fetchProblem = async(req,res)=>{
try{
    const problemId = req.params.id;
    if(!problemId){
        res.status(400).send('Problem Id is missing');
        return;
    }

    const problem = await Problem.findById(problemId).select('tittle difficulty description visibleTestCases hiddenTestCases topic initialCode referenceSolution');
    if(!problem){
        res.status(400).send('Problem is not found');
        return;
    }

    const problemData = problem.toObject();
    const isAdmin = req.result.userType==='admin';
    const hasSolved = req.result.problemsSolved.some((id)=>id.toString()===problemId);

    if(!isAdmin){
        delete problemData.hiddenTestCases;
    }
    if(!isAdmin && !hasSolved){
        delete problemData.referenceSolution;
    }

    const video = await SolutionVideo.findOne({ problemId });
    if(video){
        const responseData = {
            ...problemData,
            secureUrl: video.secureUrl,
            thumbnailUrl: video.thumbnailUrl,
            duration: video.duration
        }

        res.status(200).send(responseData);
        return;
    }

    res.status(200).send(problemData);

}
catch(err){
    res.status(500).send('Error: '+err);
}

}

const fetchAllProblem = async(req,res)=>{
try{
    const allProblems = await Problem.find({}).select('tittle difficulty topic');
    if(allProblems.length==0){
        res.status(201).send('No problems found');
        return;
    }

    res.status(201).send(allProblems);
    
}
catch(err){
    res.status(500).send('Error: '+err);
}

}

const fetchSolvedProblem = async(req,res)=>{
try{
    const userId = req.result._id;
    const user = await User.findById(userId).populate({
        path:'problemsSolved',
        select:'tittle difficulty topic',
    });

    res.status(200).send(user.problemsSolved);
    
}
catch(err){
    res.status(500).send('Error: '+err);
}

}

const fetchProblemSubmission = async(req,res)=>{
try{
    const userId = req.result._id;
    const problemId = req.params.pid;

    const submissions = await Submission.find({userId,problemId});

    res.status(200).send(submissions);
}
catch(err){
    res.status(500).send('Error: '+err);
}

}

module.exports = { createProblem,updateProblem,deleteProblem,fetchProblem,fetchAllProblem,fetchSolvedProblem,fetchProblemSubmission };