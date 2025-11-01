"use server"

import { streamText } from 'ai'
import { createStreamableValue } from '@ai-sdk/rsc'
import { createGoogleGenerativeAI } from '@ai-sdk/google'
import { Prisma } from '@prisma/client' // add
import { aiGenerateEmbeddings } from '~/lib/gemini'
import { db } from '~/server/db'

const google = createGoogleGenerativeAI({
    apiKey: process.env.GEMINI_API_KEY || '',
})

export async function askQuestionAction(question: string, projectId: string) {
    const stream = createStreamableValue()

    const queryVector = await aiGenerateEmbeddings(question)
    const vectorLiteral = `[${(queryVector ?? []).join(',')}]`
    const vec = Prisma.sql`${vectorLiteral}::vector`

    const result = await db.$queryRaw<
        { fileName: string; sourceCode: string; summary: string }[]
    >(Prisma.sql`
        SELECT "fileName", "sourceCode", "summary",
               1 - ("summaryEmbedding" <=> ${vec}) AS "similarity"
        FROM "SourceCodeEmbedding"
        WHERE "projectId" = ${projectId}
          AND 1 - ("summaryEmbedding" <=> ${vec}) > 0.5
        ORDER BY "similarity" DESC
        LIMIT 10;
    `);

    let context = ''
    for (const doc of result) {
        context += `source: ${doc.fileName} \n code content: ${doc.sourceCode} \nSummary: ${doc.summary}\n\n`
    }

    const prompt = `
        You are an ai code assistant who answer questions about codebase. your audience is technical interns
        If the question is asking about code or file you will provide detailed answer and give step by step instructions

        context block:
        ${context}
        end context block.

        question: ${question}

        you will take into account any context block provided before answering the question.
        if context is not sufficient to answer the question, you will say "I am sorry but I don't know the answer to that question based on the provided codebase."
        you will not apologize for previous answers but indicate new information found in context.
        you will not invent anything that is not drawn directly from the context
        Answer in markdown format with code snippets if needed. be as detailed as possible in the answer.
    
    `;

    (async () => {
        const { textStream } = await streamText({ model: google('gemini-2.5-flash'), prompt })
        for await (const delta of textStream) stream.update(delta)
        stream.done()
    })()

    return { output: stream.value, filesUsed: result }
}