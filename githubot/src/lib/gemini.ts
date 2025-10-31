import { GoogleGenAI } from '@google/genai'


const geminiApiKey = process?.env?.GEMINI_API_KEY;
if (!geminiApiKey) {
    throw new Error('Missing GEMINI_API_KEY environment variable');
}
const genAI = new GoogleGenAI({ apiKey: geminiApiKey });

const model = 'gemini-2.5-flash-lite';

const prompt = `
you are an expert programmer and you are summarizing a git diff. reminder about git diff:
for everyfile there are few metadata lines 
like diff --git a/lib/index.js b/lib/index.js
index 83db48f..f735c2d 100644
--- a/lib/index.js
+++ b/lib/index.js
this means that the file lib/index.js has been changed in this commit. Note this is only an example.

lines starting with + are additions
lines starting with - are deletions
line starting with neither + nor - are context lines and not part of diff

example summary comments:

* raised the amount of returned recording from \ '10'\ to \ '20'\ to allow for more data to be fetched per request [packages/server/src/lib/recordings.ts], [tests/e2e/recordings.test.ts]
* fixed bug where recordings were not being fetched correctly due to incorrect parameter name [packages/server/src/lib/recordings.ts], [tests/e2e/recordings.test.ts]
* moved the  \'octokit'\ to a separate file for better code organization [packages/server/src/lib/github.ts]
* added tests for the recordings lib to ensure correct functionality [tests/e2e/recordings.test.ts]
* updated dependencies to latest versions for better performance and security [package.json], [yarn.lock]

most commits will have less comments than this example list
 the last comment does not include the file names cause there are more than two relevant files in the hypotheitical commit

 DONOT INCLUDE PARTS OF THE EXAMPLE IN YOUR SUMMARY.

`


export const aiSummariseCommit = async (diff: string): Promise<string> => {
    const response = await genAI.models.generateContent({
        model,
        contents: `${prompt} + SUMMARISE THE FOLLOWING GIT DIFF:\n${diff}`,
        config: {
            maxOutputTokens: 1024,
        }
    });

    return response?.text ?? '';
}

