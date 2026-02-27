# Todo List Backend (Laf Cloud Functions)

This is the backend for my Todo List application, built and deployed using [Laf (Serverless Cloud Development Platform)](https://laf.dev/).

## Architecture
Since this project uses a Serverless architecture, there is no traditional backend framework (like Express or Spring Boot). The backend consists of independent cloud functions that connect directly to the cloud-hosted MongoDB database.

## Cloud Functions
The core API endpoints are written in TypeScript:
- `add_todo.ts`: Insert a new todo item into the database.
- `del_todo.ts`: Remove a specific todo item.
- `get_list.ts`: Fetch all todo items.
- `update_todo.ts`: Update the status or content of a todo item.

## Database
- MongoDB (Provided by Laf Cloud)


# ☁️ Simple Todo List (Backend API)

This repository contains the **backend code** for a full-stack Todo List application. It is built using a Serverless architecture deployed on the Laf Cloud platform, with cloud functions written in TypeScript.

👉 **Looking for the frontend?** Check out the Vue web application repository here:  
**[Link to Frontend Repository](https://github.com/duyiming649-droid/my-vue-app)**

---
*(Here you can keep the backend architecture description I provided for you earlier...)*
