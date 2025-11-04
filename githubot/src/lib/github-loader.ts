
import { GithubRepoLoader } from "@langchain/community/document_loaders/web/github";
import { aiGenerateEmbeddings, aiSummariseCode } from "./gemini";
import { db } from "~/server/db";

export async function loadGithubRepo(githubUrl: string, githubToken?: string) {
    console.log('loading github repo:', githubUrl);

    try {
        const loader = new GithubRepoLoader(githubUrl, {
            accessToken: githubToken || '',
            branch: 'main',
            recursive: true,
            unknown: 'warn',
            ignoreFiles: ['**.md', '**.json', '**.yml', '**.yaml', '**.gitignore', '**.dockerfile', '**.lock', '**.txt', 'package-lock.json', 'README.md', 'yarn.lock', 'pnpm-lock.yaml', 'bun.lockb'],

        });

        const docs = await loader.load();
        return docs;
    } catch (e) {
        console.error('error loading github repo:', e);
        return [];
    }

}



export async function indexGithubRepo(projectId: string, githubUrl: string, githubToken?: string) {
    const docs = await loadGithubRepo(githubUrl, githubToken);

    if (!docs || docs.length === 0) {
        console.error('No documents loaded from GitHub repo.');
        return;
    }

    const allEmbeddings = await generateEmbeddings(docs);

    if (!allEmbeddings || allEmbeddings.length === 0) {
        console.warn('No embeddings to save.');
        return;
    }

    console.log('saving embeddings to db...');
    console.log('total embeddings to save:', allEmbeddings.length);

    const results = await Promise.allSettled(
        allEmbeddings.map(async (embedding) => {
            if (!embedding) return;
            try {
                // console.log('saving embedding for file:', embedding.fileName ?? embedding.summary?.slice(0, 40));

                const sourceEmbedding = await db.sourceCodeEmbedding.create({
                    data: {
                        projectId,
                        summary: embedding.summary,
                        sourceCode: embedding.sourceCode,
                        fileName: embedding.fileName,
                    },
                });

                console.log('created sourceEmbedding id:', sourceEmbedding.id);

                const vecArray: number[] = Array.isArray(embedding.embeddings)
                    ? (embedding.embeddings as number[])
                    : [];

                if (vecArray.length > 0) {
                    const vectorLiteral = `[${vecArray.join(',')}]`;
                    console.log('updating embedding vector for file:', embedding.fileName);
                    await db.$executeRawUnsafe(
                        `UPDATE "SourceCodeEmbedding" SET "summaryEmbedding" = $1::vector WHERE "id" = $2`,
                        vectorLiteral,
                        sourceEmbedding.id,
                    );
                } else {
                    console.log('No embedding vector values for file:', embedding.fileName);
                }

                return { ok: true, id: sourceEmbedding.id };
            } catch (err) {
                console.error('Failed to save embedding for', embedding?.fileName, err);
                throw err;
            }
        })
    );

    const rejected = results.filter(r => r.status === 'rejected') as PromiseRejectedResult[];
    if (rejected.length) {
        const example = rejected[0];
        console.error(`Failed to save ${rejected.length} embedding(s). Example error:`, example?.reason);
    } else {
        console.log('all embeddings saved.');
    }
}

export async function generateEmbeddings(docs?: any[]): Promise<any[]> {
    try {
        if (!docs || docs.length === 0) {
            console.warn('No documents provided to generateEmbeddings.');
            return [];
        }

        const embeddings = await Promise.all(
            docs.map(async (doc) => {
                const summaryRaw = await aiSummariseCode(doc);
                const summary = summaryRaw ?? 'No summary available fromai';
                // console.log('generated summary for file:', doc.metadata.source);
                console.log(summary.slice(0, 20));

                const embeddings = await aiGenerateEmbeddings(summary);
                // console.log('generated embeddings for file length:', embeddings?.length);

                return {
                    summary,
                    embeddings,
                    sourceCode: JSON.parse(JSON.stringify(doc.pageContent)),
                    fileName: doc.metadata.source,
                }
            })
        )
        return embeddings;
    }
    catch (e) {
        console.error('error generating embeddings:', e);
        return [];
    }

}


