const env = require("./config/env");
const createApp = require("./app");

const app = createApp();

app.listen(env.port, async () => {
  console.log(`StudyFlow backend running on http://localhost:${env.port}`);
  console.log(`Supabase configured: ${env.isSupabaseConfigured()}`);
  console.log(`Gemini AI configured: ${env.isGeminiConfigured()}`);
  if (env.isSupabaseConfigured()) {
    try {
      const { ensureKnowledgeBaseIndexed } = require("./services/knowledgeBaseService");
      await ensureKnowledgeBaseIndexed();
    } catch (error) {
      console.error("Sensei RAG setup failed:", error.message);
      console.error("Check that backend/schema.sql has been run in Supabase and the backend has valid Supabase/Gemini keys.");
    }
  }
});
