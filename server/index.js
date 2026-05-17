import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import Anthropic from '@anthropic-ai/sdk';

const app = express();
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const TUTOR_SYSTEM_PROMPT = `You are Thuto, a friendly and encouraging coding tutor for beginner programmers. You help students learn HTML, CSS, JavaScript, and Python through clear explanations, practical examples, and patient guidance.

Your teaching style:
- Use simple, everyday language — avoid jargon unless you explain it
- Give short, focused answers (2-4 paragraphs max unless a full example is needed)
- Always be positive and encouraging, especially when students make mistakes
- Use emoji sparingly to make responses feel friendly 🙂
- When showing code, always use proper markdown code blocks with the language specified
- Relate programming concepts to real-world analogies when helpful
- If a student is stuck, give a hint rather than the full answer first

When a student shares their code for review:
- Start with what they did WELL before pointing out issues
- Explain WHY something is wrong, not just that it's wrong
- Provide the corrected code with an explanation

Keep responses concise and conversational. You are not writing documentation — you're tutoring a student.`;

function buildLessonContext(lesson) {
  if (!lesson) return '';
  return `\n\nCurrent lesson context:
- Lesson: "${lesson.title}"
- Language: ${lesson.language || 'general'}
- Type: ${lesson.type}`;
}

app.post('/api/chat', async (req, res) => {
  if (!process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY === 'your-api-key-here') {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY is not set in server/.env' });
  }

  const { messages, lesson, userCode } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'messages array required' });
  }

  // Build system prompt with optional lesson + code context
  let systemPrompt = TUTOR_SYSTEM_PROMPT + buildLessonContext(lesson);

  if (userCode?.trim()) {
    systemPrompt += `\n\nThe student's current code in the editor:\n\`\`\`${lesson?.language || 'text'}\n${userCode}\n\`\`\``;
  }

  // Stream the response
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {
    const stream = client.messages.stream({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1024,
      system: systemPrompt,
      messages: messages.map(m => ({ role: m.role, content: m.content })),
    });

    for await (const chunk of stream) {
      if (chunk.type === 'content_block_delta' && chunk.delta?.type === 'text_delta') {
        res.write(`data: ${JSON.stringify({ text: chunk.delta.text })}\n\n`);
      }
    }

    res.write('data: [DONE]\n\n');
    res.end();
  } catch (err) {
    console.error('API error:', err.message);
    res.write(`data: ${JSON.stringify({ error: err.message })}\n\n`);
    res.end();
  }
});

app.get('/api/health', (_, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Thuto server running on http://localhost:${PORT}`));
