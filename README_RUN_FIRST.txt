STUDYFLOW - QUICK START (WINDOWS)

1. Extract this ZIP completely.
2. Install Node.js LTS from https://nodejs.org/ if Node/npm are not recognized.
   During setup, enable Add to PATH. Restart Command Prompt after installation.
3. Double-click RUN_PROJECT.bat.
4. Your browser opens http://localhost:5000. Keep the black terminal window open.

IMPORTANT:
- Frontend Local Preview works without API credentials.
- Sensei AI + actual RAG retrieval require Supabase and Gemini API credentials.
- On first run, RUN_PROJECT.bat creates backend/.env. Open it in Notepad and fill:
  SUPABASE_URL
  SUPABASE_SERVICE_ROLE_KEY (keep private; never publish this key)
  GEMINI_API_KEY
- Then run backend/schema.sql once in Supabase Dashboard -> SQL Editor.
- Stop server with Ctrl+C in the terminal.

RAG source PDF:
backend/uploads/Smart_Student_Planner_RAG_Study_Guide.pdf

Main RAG code:
backend/src/services/ragService.js
backend/src/services/knowledgeBaseService.js
backend/src/routes/aiRoutes.js
backend/src/services/geminiService.js
