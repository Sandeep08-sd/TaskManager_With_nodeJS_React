# #chat_Start_01: Project kickoff & learning goals

**Ref ID:** `#chat_Start_01`
**Date:** 2026-12-06 / 2026-12-07
**Use:** Paste `#chat_Start_01` in a new chat with Claude to restore the context of how this
project started. Claude will read this file.

---

## Prompt 1: Original request (verbatim)

> I am a sofeware developer and I wanted to learn react, node js andpostgreeSql and database connection, architecture, design and implementation of an app, deployment and hoisting,
>
> I wanted to learn from the basic to master level. Even though I have some basic knowledge of developement.
>
> So create a basic forder structure for my task management and trackker tool like zira, Azure devops workItems
>
> I wanted to learn it my own, I wanted to know why any code is added and how optimization can be done, for security what are the best pratices should I use,
> while choosing the tech stack what I have to keep in mind . These things I have to get properly.
>
> So as senior guid me step by step.  Wanted to start with react and ts

## Prompt 2: Plan change + progress tracking (verbatim)

> we do one thing save this prompt as a file. and for u r referance give me a ref ID like , #chat_Start_01
>
> and I don't even know the type script and how to code in type script. Also in React I am not aware of the hooks and state and props also.
>
> But m goal is to learn and implement in a app.
> So change my plan, complete step by step and track my progress.
>
> To track my progress create a HTML and Css file here, with all concepts as to do task for me and when ever I do compele the task, update that check mark in html page so that I can evaluate myself.

---

## Summary of what was agreed

- **Project:** a Jira / Azure DevOps-style work-item tracker. Stack: React + TypeScript,
  Node.js (Express), PostgreSQL. Monorepo with `client/` and `server/`.
- **Learner profile:** software developer with basic knowledge. **New to TypeScript and
  React (hooks, state, props)**, so the plan starts from modern JavaScript, then TypeScript, then React.
- **Learning style:** learn by building it yourself. Claude explains *why* each piece exists,
  covers optimization and security, and reviews your code like a senior engineer.
  Claude does **not** write the app for you.
- **Plan:** 10 phases (P0–P9), ~130 concept tasks. See [../00-roadmap.md](../00-roadmap.md).
- **Progress tracking:** [../../progress/index.html](../../progress/index.html).
  - Tell Claude "done P1-05" (or a list of IDs). Claude marks the task `checked` in the
    HTML with the completion date, ideally after reviewing your code or answers.
  - You can also tick boxes yourself in the browser. Those ticks are saved in the
    browser only (localStorage).

## Files created in this chat
- `README.md`, `.gitignore`, `.editorconfig`
- `docs/00-roadmap.md`, `01-tech-stack.md`, `02-architecture.md`, `03-security.md`
- `docs/adr/0001-monorepo-structure.md`
- `docs/steps/P0-setup.md`, `P1-javascript.md`, `P3-react-setup.md`
- `progress/index.html`, `styles.css`, `tracker.js`
- `client/LEARNING.md`, `server/README.md`, `playground/README.md`
