
import z from "zod";
import { createTRPCRouter, privateProcedure, publicProcedure } from "../trpc";
import { pollCommits } from "~/lib/github";
import { indexGithubRepo } from "~/lib/github-loader";


export const projectRouter = createTRPCRouter({
    createProject: privateProcedure.input(
        z.object({
            projectName: z.string().min(1),
            repoUrl: z.string().url(),
            githubToken: z.string().optional(),
        })
    ).mutation(async ({ ctx, input }) => {
        console.log("create project called");
        // console.log("input:", input);

        const project = await ctx.db.project.create({
            data: {
                projectName: input.projectName,
                repoUrl: input.repoUrl,
                githubToken: input.githubToken,
                userProjects: {
                    create: {
                        userId: ctx.user.userId!,
                    }
                }
            }
        })
        console.log("create project called", project);

        await indexGithubRepo(project.id, project.repoUrl, project.githubToken ?? '')
        await pollCommits(project.id);

        return project;
    }),

    getProjects: privateProcedure.query(async ({ ctx }) => {
        const projects = await ctx.db.project.findMany({
            where: {
                userProjects: {
                    some: {
                        userId: ctx.user.userId!,
                    }
                },
                deletedAt: null
            }
        });
        return projects;
    }),

    getCommits: privateProcedure.input(z.object({
        projectId: z.string().min(1),
    })).query(async ({ ctx, input }) => {

        pollCommits(input.projectId).then().catch(console.error);
        const commits = await ctx.db.commit.findMany({
            where: {
                projectId: input.projectId,
            },
            orderBy: {
                commitDate: 'desc',
            }
        });
        return commits;
    }),

});