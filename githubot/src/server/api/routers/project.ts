
import z from "zod";
import { createTRPCRouter, privateProcedure, publicProcedure } from "../trpc";
import { pollCommits } from "~/lib/github";
import { indexGithubRepo } from "~/lib/github-loader";


export const projectRouter = createTRPCRouter({
    createProject: privateProcedure.input(
        z.object({
            projectName: z.string(),
            repoUrl: z.string().url(),
            githubToken: z.string().optional(),
        })
    ).mutation(async ({ ctx, input }) => {
        console.log("create project called");

        try {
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
        } catch (e) {
            console.error("Error creating project:", e);
            throw new Error("Failed to create project");
        }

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
        projectId: z.string(),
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

    saveAnswer: privateProcedure.input(
        z.object({
            projectId: z.string(),
            question: z.string(),
            fileReferences: z.any(),
            answer: z.string(),
        })
    ).mutation(async ({ ctx, input }) => {
        const saved = await ctx.db.question.create({
            data: {
                projectId: input.projectId,
                question: input.question,
                fileReferences: input.fileReferences,
                answer: input?.answer,
                userId: ctx.user.userId!,
            }
        });
        return saved;
    }),

    getQuestions: privateProcedure.input(
        z.object({
            projectId: z.string(),
        })
    ).query(async ({ ctx, input }) => {
        if (!ctx.user.userId || !input.projectId) {
            return [];
        }
        const questions = await ctx.db.question.findMany({
            where: {
                projectId: input.projectId,
                userId: ctx.user.userId!,
            },
            include: {
                user: true,
            },
            orderBy: {
                createdAt: 'desc',
            }
        });
        return questions;
    }),

    archiveProject: privateProcedure.input(
        z.object({
            projectId: z.string(),
        })
    ).mutation(async ({ ctx, input }) => {
        const archived = await ctx.db.project.update({
            where: {
                id: input.projectId,
            },
            data: {
                deletedAt: new Date(),
            }
        });
        return archived;
    }),

    getTeamMembers: privateProcedure.input(
        z.object({
            projectId: z.string(),
        })
    ).query(async ({ ctx, input }) => {
        const userProjects = await ctx.db.userProject.findMany({
            where: {
                projectId: input.projectId,
            },
            include: {
                user: true,
            }
        });
        return userProjects;
    }),


});