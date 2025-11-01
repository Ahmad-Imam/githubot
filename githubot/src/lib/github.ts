
import { Octokit } from 'octokit'
import { db } from '~/server/db';
import axios from 'axios'
import { aiSummariseCommit } from './gemini';

export const octokit = new Octokit({
    auth: process.env.GITHUB_TOKEN,
})

// const githubUrl = 'https://github.com/docker/genai-stack';


type Response = {
    commitHash: string;
    commitMessage: string;
    commitAuthorName: string;
    commitAuthorAvatarUrl: string;
    commitDate: string;
}

export const getCommitHashes = async (githubUrl: string): Promise<Response[]> => {
    // githubUrl = 'https://github.com/docker/genai-stack';
    const [_, owner, repo] = githubUrl.match(/github\.com\/([^\/]+)\/([^\/]+)/) || [];
    if (!owner || !repo) {
        throw new Error('Invalid GitHub URL');
    }

    const { data } = await octokit.rest.repos.listCommits({
        owner,
        repo,
    })
    const sortedCommits = data.sort((a, b) => new Date(b.commit.author?.date || '').getTime() - new Date(a.commit.author?.date || '').getTime());



    return sortedCommits.map((commit): Response => ({
        commitHash: commit.sha,
        commitMessage: commit.commit.message ?? "",
        commitAuthorName: commit.commit.author?.name ?? 'Unknown',
        commitAuthorAvatarUrl: commit.author?.avatar_url ?? '',
        commitDate: commit.commit.author?.date ?? '',
    }));
}


export const pollCommits = async (projectId: string) => {
    const { project, githubUrl } = await fetchProjectGithubUrl(projectId);
    if (!project || !githubUrl) {
        throw new Error('Project or GitHub URL not found');
    }
    const commitHashes = await getCommitHashes(githubUrl);
    // console.log('fetched commit hashes:', commitHashes[0]);
    const unprocessedCommits = await filterUnprocessedCommits(projectId, commitHashes);
    // console.log('unprocessed commits:', unprocessedCommits[0]);
    const summaryResponse = await Promise.allSettled(unprocessedCommits.map(async (commit) => {
        return summariseCommit(githubUrl, commit.commitHash);
    }));
    // console.log('commit summarization responses:', summaryResponse);
    const summaries = summaryResponse.map((response, index) => {
        // console.log('summary response for commit', unprocessedCommits[index]?.commitHash, ':', response);
        if (response.status === 'fulfilled') {
            return response.value
        }
        return 'No commit summary available';
    });
    // console.log('creating commit with summary:', summaries[0]);
    const commits = await db.commit.createMany({
        data: summaries.map((summary, index) => {
            return {
                projectId,
                commitHash: unprocessedCommits[index]!.commitHash,
                commitMessage: unprocessedCommits[index]!.commitMessage,
                commitAuthorName: unprocessedCommits[index]!.commitAuthorName,
                commitAuthorAvatarUrl: unprocessedCommits[index]!.commitAuthorAvatarUrl,
                commitDate: new Date(unprocessedCommits[index]!.commitDate),
                summary
            }
        })
    })
    console.log('poll commit done')
    return commits;
}

async function fetchProjectGithubUrl(projectId: string): Promise<{ project: any, githubUrl: string }> {

    const project = await db.project.findUnique({
        where: {
            id: projectId,
        },
    });

    if (!project) {
        return { project: null, githubUrl: '' };
    }


    return { project, githubUrl: project.repoUrl };
}

async function filterUnprocessedCommits(projectId: string, commitHashes: Response[]): Promise<Response[]> {
    const processedCommits = await db?.commit?.findMany({
        where: {
            projectId,
        },
        select: {
            commitHash: true,
        },
    });

    const processedCommitHashes = new Set(processedCommits?.map(c => c.commitHash));

    const unprocessedCommits = commitHashes.filter(c => !processedCommitHashes?.has(c.commitHash));

    return unprocessedCommits;
}

async function summariseCommit(githubUrl: string, commitHash: string): Promise<string> {

    const { data } = await axios.get(`${githubUrl}/commit/${commitHash}.diff`,
        {
            headers: {
                'Accept': 'application/vnd.github.v3.diff',
            }
        }
    );
    // console.log('fetched diff for commit', commitHash, ':', data.substring(0, 200), '...');
    return await aiSummariseCommit(data) || '';
}

