# Smart Student Planner Backend

## Windows quick start
From the extracted project folder, double-click `RUN_PROJECT.bat`. It checks Node.js/npm, installs backend packages on first run, and opens `http://localhost:5000`.

## Manual setup
1. Install Node.js LTS (Node.js 20 or newer) from https://nodejs.org/.
2. Open a terminal in this `backend` folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and fill in your Supabase URL, Supabase service-role key, and Gemini API key. Keep `.env` private.
5. In Supabase SQL Editor, run `schema.sql` once.
6. Run `npm start` and open `http://localhost:5000`.

The frontend can display Local Preview without API keys. Supabase is needed for cloud-saved planner data and RAG storage. Gemini is needed for AI answers and embeddings.

## RAG indexing
The bundled `uploads/Smart_Student_Planner_RAG_Study_Guide.pdf` is read on backend startup when Supabase is configured. Its text is extracted, split into overlapping chunks, optionally embedded with Gemini, and stored in `materials` / `material_chunks`. Sensei retrieves relevant chunks to ground its answer.

## Tests
Run `npm test` from this folder.

## Important security note
This project is configured as an open demo without user authentication. Do not deploy it publicly with a Supabase service-role key until authentication and server-side authorization have been added.
