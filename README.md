# Githubot

## Welcome to Githubot.

Live: https://githubot-three.vercel.app/

If live link is not working please refer to the Demo video

## Information

Githubot is an AI assistant for your github repository. It uses LLM and RAG for providing answers from the repository. The application is built using Next.js, TRPC, PostgresDB and Prisma. Initial repo template created using T3 Stack. Authentication done using Clerk.

Sample project joining link: https://githubot-three.vercel.app/join/cmhkn7wvy006tqtrq0yooxy56

### Note about Gemini free tier

**Warning:** Gemini’s free tier has strict rate limits. Parsing large repositories can exceed those limits and fail.

Recommendations:

- Test with small repositories or a limited subset of files.
- Exclude large folders (node_modules, .git, dist/build).
- Limit file types or sample files to reduce total tokens.

## Frontend Instructions

1. Go to ./githubot
2. Add your github token to a .env file
3. run npx prisma generate && next build
4. Enjoy !!!
5. You must add github token when creating project for private repo.

## Application Features

1. View commit log and their summary from a github repository

2. Ask any questions about the repository and view the answer along with relevant code files. Save the answer for future reference.

3. Invite more people to the project

4. Login via google to create or modify anything on the website.

5. You can archive a project to remove it for everyone permanently.

## Demo

https://github.com/user-attachments/assets/5583d8e4-49bc-43f6-b387-d221d5c1139c

## Sample Screenshots

| <img src="https://github.com/user-attachments/assets/ae935f9a-1c6b-4aeb-adc0-cf3f85a1783a" width=100% height=100%> |
| :----------------------------------------------------------------------------------------------------------------: |
|                                                 _DASHBOARD SCREEN_                                                 |

| <img src="https://github.com/user-attachments/assets/e09f0273-cca5-4cb8-b44a-6ba2d4cfa3e3" width=100% height=100%> |
| :----------------------------------------------------------------------------------------------------------------: |
|                                                    _QA SCREEN_                                                     |

| <img src="https://github.com/user-attachments/assets/83423096-a9e7-4346-af7e-ac2b14cc3ec6" width=100% height=100%> |
| :----------------------------------------------------------------------------------------------------------------: |
|                                                 _Question SCREEN_                                                  |

| <img src="https://github.com/user-attachments/assets/ab1e8ed2-4fa8-427a-aaa4-14549bd7458c" width=100% height=100%> |
| :----------------------------------------------------------------------------------------------------------------: |
|                                               _Answer Screen SCREEN_                                               |

### Application Limitations

- Currently, it's not possible to store tokens inside the application
- Archiving project removes it from all users. Data is still inside DB. (Will look into deleting from DB in future)
