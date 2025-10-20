# Zen

**Project Link:** https://zen.fuadnafiz98.com

_Bismillahir Rahmanir Rahim,_

## Motivation

While exploring the Quran.Foundation API, I was highly impressed by its elegant design and the sheer volume of Quranic data it provides. This gave me an idea: to develop an AI Chat interface that answers users' questions with accurate Quranic citations.

This project goes beyond a simple chat. As the AI provides its response, users can also listen to the recitation of the cited ayats (verses). I believe this multi-sensory experience offers a powerful and engaging way to learn about the Quran and seek clarifications.

Using LLM chat interfaces to answer queries is now common, but my project provides a solid foundation for delivering highly accurate Quranic information with direct, verifiable citations retrieved from the Quran.Foundation API.

## Approach

To build this project, I first needed to figure out how to construct the agentic flow that will:

- Understand the User's query
- Search for relevant verses from the Quran
- Retrieve the ayats, recitations, etc., from the Quran.Foundation API
- Provide a structured output

For this project I decided to use Next.js and Convex. Vercel AI SDK provides a great way to construct agentic workflows and I decided to use that. I prepared the API calls and wrote the functions to use as "tools". I needed to authenticate the requests so rather than requesting everytime I used a Redis cache to cache the access keys. Then I prepared the system prompts, tool calls and the backend with Next.js's API route.

After that I prepared the frontend with React.js, Tailwind CSS and Shadcn UI. I used Convex as a database. Convex is a great reactive database system that also integrates well with Better Auth so I was able to integrate the Google Login in the system.

## Tech Stack

**Frontend:** React.js, Next.js, Tailwind CSS, Shadcn UI, Vercel AI Elements

**Backend:** Convex, Next.js API routes

**Authentication:** Better Auth

**Caching:** Redis

**AI:** Vercel AI SDK, Vercel AI Gateway
