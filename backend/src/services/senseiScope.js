const REFUSAL = "I can help only with Smart Student Planner and student study-planning topics. Please ask a related question.";

// Keep Sensei focused on the planner and the study-planning topics in its knowledge guide.
const ALLOWED_TOPIC = /\b(hello|hi|hey|sensei|smart student planner|study planner|study plan|study planning|study schedule|timetable|task|tasks|assignment|assignments|exam|exams|revision|revise|reminder|reminders|pomodoro|study session|study sessions|study material|study materials|pdf|mcq|quiz|quizzes|progress|productivity|notes|deadline|subject|chapter|break|focus|concentration|academic|attendance|data structures|java|programming|class notes)\b/i;

function isAllowedSenseiQuestion(value) {
  const message = String(value || "").trim();
  return message.length > 0 && ALLOWED_TOPIC.test(message);
}

module.exports = { REFUSAL, isAllowedSenseiQuestion };
