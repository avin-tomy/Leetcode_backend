const Problem = require('../models/problem');
const Submission = require('../models/submission');
const { getLanguageId,submitBatch,getBatchResult } = require('../utils/userProblemUtils');
const decode = require('../utils/decode');

const submitProblem = async(req,res)=>{
try{
    const userId = req.result._id;

    const problemId = req.params.id;
    if(!problemId){
        res.status(400).send('Problem Id is missing');
        return;
    }

    const {code,language} = req.body;
    if(!code || !language){
        res.status(400).send('Some fields are missing');
        return;
    }

    const problem = await Problem.findById(problemId);
    if(!problem){
        res.status(400).send('Problem not found');
        return;
    }


    const submissionResult = await Submission.create({
        userId,
        problemId,
        code,
        language,
        status:'pending',
        totalTestCases:problem.hiddenTestCases.length,
    });

    const language_id = getLanguageId(language);
    const submissions = [];
    
    problem.hiddenTestCases.forEach((obj)=>{
        const {input,output} = obj;
        const batchItem = {
            language_id:language_id,
            source_code:code,
            stdin:input,
            expected_output:output,
        }
        submissions.push(batchItem);
    })
    
    const batchTokens = await submitBatch(submissions);
    
    const tokens = batchTokens.map((obj)=>obj.token);

    const batchResult = await getBatchResult(tokens);

    let testCasesPassed = 0;
    let runtime = 0;
    let memory = 0;
    submissionResult.errorMessage = 'No error';
    submissionResult.status = 'accepted';

    for(const obj of batchResult){
        if(obj.status_id==3){
            testCasesPassed++;
            runtime = runtime + parseFloat(obj.time);
            memory = Math.max(memory,obj.memory);
        }
        else if(obj.status_id==4 || obj.status_id==5){
            submissionResult.status = 'wrong';
            submissionResult.errorMessage = obj.status.description;
        }
        else{
            submissionResult.status = 'error';
            submissionResult.errorMessage = obj.status.description;
        }
    }

    submissionResult.testCasesPassed = testCasesPassed;
    submissionResult.runtime = runtime;
    submissionResult.memory = memory;

    await submissionResult.save();

    const alreadySolved = req.result.problemsSolved.includes(problemId);
    if(!alreadySolved){
        req.result.problemsSolved.push(problemId);
    }

    await req.result.save();

    const accepted = (submissionResult.status === 'accepted');

    res.status(201).json({
        accepted,
        totalTestCases: submissionResult.totalTestCases,
        passedTestCases: testCasesPassed,
        runtime,
        memory,
        error: submissionResult.errorMessage
    });

}
catch(err){
    res.status(500).send('Error: '+err);
}

}

const runProblem = async(req,res)=>{
try{
    const userId = req.result._id;

    const problemId = req.params.id;
    if(!problemId){
        res.status(400).send('Problem Id is missing');
        return;
    }

    const {code,language} = req.body;
    if(!code || !language){
        res.status(400).send('Some fields are missing');
        return;
    }

    const problem = await Problem.findById(problemId);
    if(!problem){
        res.status(400).send('Problem not found');
        return;
    }

    const language_id = getLanguageId(language);
    const submissions = [];
    
    problem.visibleTestCases.forEach((obj)=>{
        const {input,output} = obj;
        const batchItem = {
            language_id:language_id,
            source_code:code,
            stdin:input,
            expected_output:output,
        }
        submissions.push(batchItem);
    })
    
    const batchTokens = await submitBatch(submissions);
    
    const tokens = batchTokens.map((obj)=>obj.token);

    const batchResult = await getBatchResult(tokens);

    let testCasesPassed = 0;
    let runtime = 0;
    let memory = 0;
    let status = true;
    let errorMessage = null;

    for(const obj of batchResult){
        if(obj.status_id==3){
           testCasesPassed++;
           runtime = runtime+parseFloat(obj.time);
           memory = Math.max(memory,obj.memory);
        }
        else{
            if(obj.status_id==4){
                status = false;
                errorMessage = obj.stderr;
            }
            else{
                status = false
                errorMessage = obj.stderr;
            }
        }
    }

    res.status(200).json({
        success:status,
        testCases: batchResult,
        runtime,
        memory
    });

}
catch(err){
    res.status(500).send('Error: '+err);
}

}

module.exports = { submitProblem,runProblem };