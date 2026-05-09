import type { TarotCard, EmotionType } from '../types';

interface GeminiReadingResult {
  mirrorSentence: string;
  connectionSentence: string;
  ritualSentence: string;
}

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

/**
 * 调用 Gemini 生成解读。失败返回 null。
 * MVP 阶段：如果没有配置 API key（通过环境或硬编码），直接返回 null 走 fallback。
 */
export async function requestGeminiReading(
  card: TarotCard,
  emotion: EmotionType,
  extraNote?: string,
): Promise<GeminiReadingResult | null> {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) {
    // 未配置 API key，静默 fallback
    return null;
  }

  const position = card.isReversed ? '逆位' : '正位';
  const prompt = [
    `你是塔罗解读师。用户抽到「${card.nameZh}」（${position}），当前情绪为「${emotion}」。`,
    extraNote ? `用户补充说明：${extraNote}` : '',
    `请用温暖、有洞察力的语气，用中文生成三段话（每段在140字以内），格式为严格JSON：`,
    `{ "mirrorSentence": "...", "connectionSentence": "...", "ritualSentence": "..." }`,
    `mirrorSentence：看到用户当前状态的一句话，让ta感到被理解。`,
    `connectionSentence：将牌面与用户处境连接，给出洞察。`,
    `ritualSentence：一个微小、可执行的仪式建议。`,
  ].filter(Boolean).join('\n');

  try {
    const res = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.9, maxOutputTokens: 300 },
      }),
    });

    if (!res.ok) return null;

    const data = await res.json();
    const text: string = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
    // 尝试解析 JSON
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    const parsed = JSON.parse(jsonMatch[0]);
    if (parsed.mirrorSentence && parsed.connectionSentence && parsed.ritualSentence) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}
