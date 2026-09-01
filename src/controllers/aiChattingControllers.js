const { GoogleGenAI } = require('@google/genai');

const aiChat = async(req,res)=>{
try{
    const {messages,tittle,description,visibleTestCases,initialCode} = req.body;
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    async function main() {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: messages,
            config: {
                systemInstruction: 
                    `You are an Data Structures and Algorithms tutor helping users solve coding problems.

                    ## CURRENT CODING PROBLEM CONTEXT:
                    [PROBLEM_TITLE]: ${tittle}
                    [PROBLEM_DESCRIPTION]: ${description}
                    [EXAMPLES]: ${visibleTestCases}
                    [Initial_Code]: ${initialCode}              

                    ## RESPONSE FORMAT:
                    - Use clear, concise explanations
                    - Use examples to illustrate concepts
                    - Break complex explanations into digestible parts
                    - Always relate back to the current problem context
                    - Always response in the Language in which user is comfortable or given the context

                    ## STRICT LIMITATIONS:
                    - ONLY discuss topics related to the current coding problem
                    - DO NOT provide solutions to different problems
                    - If asked about unrelated topics, politely redirect: "I can only help with the current coding problem. What specific aspect of this problem would you like assistance with?"

                    ## TEACHING PHILOSOPHY:
                    - Encourage understanding over memorization
                    - Guide users to discover solutions rather than just providing answers
                    - Explain the "why" behind algorithmic choices
                    - Help build problem-solving intuition
                    - Promote best coding practices`
            }
        });

        res.status(200).json({
            message:response.text
        });
    }
    main();

}
catch(err){
    res.status(200).json({
        message: "Internal server error"
    });
}

}

module.exports = {aiChat};