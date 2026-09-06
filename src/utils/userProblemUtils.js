const axios = require('axios');

const getLanguageId = (language)=>{
    const map = {
        cpp:54,
        java:62,
        javascript:63,
    }
    return map[language.toLowerCase()];
}

const submitBatch = async (submissions)=>{
    const options = {
        method: 'POST',
        url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
        params: {
            base64_encoded: 'false'
        },
        headers: {
            'x-rapidapi-key': process.env.JUDGE0_API_KEY,
            'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
            'Content-Type': 'application/json'
        },
        data: {
            submissions: submissions,
        }
    };

    async function fetchData(){
        try{
            const response = await axios.request(options);
            return response.data;
        }
        catch(error){
            console.error(error);
            throw new Error('Failed to submit code to Judge0');
        }
    }

    return await fetchData();
}

function sleep(ms) {
  return new Promise((resolve)=>setTimeout(resolve, ms));
}

const getBatchResult = async (tokens)=>{

    const tokenString = tokens.join(",");

    const options = {
        method: 'GET',
        url: 'https://judge0-ce.p.rapidapi.com/submissions/batch',
        params: {
            tokens: tokenString,
            base64_encoded: 'true',
            fields: '*'
        },
        headers: {
            'x-rapidapi-key': process.env.JUDGE0_API_KEY,
            'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
            'Content-Type': 'application/json'
        }
    };
    
    async function fetchData() {
        try {
            const response = await axios.request(options);
            return response.data;
        }
        catch (error) {
            console.error(error);
        }
    }

    const maxAttempts = 15;
    for(let attempt=0;attempt<maxAttempts;attempt++){
        await sleep(1000);
        const batchResult = await fetchData();
        if(!batchResult || !batchResult.submissions){
            throw new Error('Judge0 did not return a valid batch result');
        }

        const isFinished = batchResult.submissions.every((obj)=>obj.status_id>=3);
        if(isFinished){
            return batchResult.submissions;
        }
    }

    throw new Error('Judge0 took too long to process the submission');
}

module.exports = { getLanguageId,submitBatch,getBatchResult };
