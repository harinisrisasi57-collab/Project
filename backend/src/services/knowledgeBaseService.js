const fs = require("fs");
const path = require("path");
const { getSupabase } = require("../config/supabase");
const { extractTextFromPdf, indexMaterialChunks } = require("./ragService");

const PDF_PATH = path.resolve(__dirname, "../../uploads/Smart_Student_Planner_RAG_Study_Guide.pdf");
const FILE_NAME = "Smart_Student_Planner_RAG_Study_Guide.pdf";
const TITLE = "Smart Student Planner – Student Study Planning & Productivity Guide";

async function ensureKnowledgeBaseIndexed() {
  if (!fs.existsSync(PDF_PATH)) {
    console.warn("Sensei RAG guide PDF is missing:", PDF_PATH);
    return;
  }

  const supabase = getSupabase();
  const { data: existing, error: findError } = await supabase
    .from("materials")
    .select("id, extracted_text")
    .eq("file_name", FILE_NAME)
    .limit(1)
    .maybeSingle();
  if (findError) throw findError;

  let material = existing;
  const buffer = fs.readFileSync(PDF_PATH);
  const extractedText = await extractTextFromPdf(buffer);
  if (!extractedText) throw new Error("No readable text was extracted from the Sensei RAG PDF.");

  if (!material) {
    const { data, error } = await supabase
      .from("materials")
      .insert({
        title: TITLE,
        subject: "Smart Student Planner",
        description: "Built-in knowledge source for Sensei AI RAG.",
        file_name: FILE_NAME,
        file_size_bytes: buffer.length,
        storage_path: "bundled:Smart_Student_Planner_RAG_Study_Guide.pdf",
        file_url: "",
        extracted_text: extractedText.slice(0, 100000)
      })
      .select("id, extracted_text")
      .single();
    if (error) throw error;
    material = data;
  }

  const { count, error: countError } = await supabase
    .from("material_chunks")
    .select("id", { count: "exact", head: true })
    .eq("material_id", material.id);
  if (countError) throw countError;

  if (!count) {
    const indexed = await indexMaterialChunks(material.id, extractedText);
    console.log(`Sensei RAG knowledge guide indexed: ${indexed} chunks.`);
  } else {
    console.log(`Sensei RAG knowledge guide already indexed: ${count} chunks.`);
  }
}

module.exports = { ensureKnowledgeBaseIndexed };
