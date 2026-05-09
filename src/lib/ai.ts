'use client';

export async function callAI(
  prompt: string,
  apiKeys: { openai: string; gemini: string }
): Promise<string> {
  // Try OpenAI first
  if (apiKeys.openai) {
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKeys.openai}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content:
                'You are an expert resume writer and career coach. Provide professional, concise, and impactful content.',
            },
            { role: 'user', content: prompt },
          ],
          max_tokens: 1000,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      if (data.choices?.[0]?.message?.content) {
        return data.choices[0].message.content;
      }
    } catch {
      console.warn('OpenAI call failed, trying Gemini...');
    }
  }

  // Fallback to Gemini
  if (apiKeys.gemini) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKeys.gemini}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { maxOutputTokens: 1000, temperature: 0.7 },
          }),
        }
      );
      const data = await res.json();
      if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
        return data.candidates[0].content.parts[0].text;
      }
    } catch {
      console.warn('Gemini call failed');
    }
  }

  return 'Please configure your API keys in Settings to use AI features. Go to Settings → API Keys and enter your OpenAI or Gemini API key.';
}

export function getWriteSummaryPrompt(jobTitle: string, experience: string): string {
  return `Write a compelling professional summary for a ${jobTitle || 'professional'}. ${experience ? `Here is their experience context: ${experience}` : ''} 
Keep it 2-3 sentences, impactful, and ATS-friendly. Focus on value and results. Do not use first person pronouns. Return ONLY the summary text, no quotes or labels.`;
}

export function getImproveTextPrompt(text: string, section: string): string {
  return `Improve this ${section} text for a professional resume. Make it more impactful, concise, and ATS-friendly. Use strong action verbs and quantify achievements where possible.

Original text:
${text}

Return ONLY the improved text, no explanations.`;
}

export function getSuggestSkillsPrompt(jobTitle: string, existingSkills: string[]): string {
  return `Suggest 8-10 relevant technical and soft skills for a ${jobTitle || 'professional'} resume. ${existingSkills.length > 0 ? `They already have: ${existingSkills.join(', ')}. Suggest different ones.` : ''}
Return as a comma-separated list only, no numbers or bullets.`;
}

export function getATSKeywordsPrompt(jobDescription: string): string {
  return `Analyze this job description and extract the top 15 most important ATS keywords and phrases that a resume should include. 

Job Description:
${jobDescription}

Return as a comma-separated list of keywords only.`;
}

export async function testAPIConnection(
  provider: 'openai' | 'gemini',
  key: string
): Promise<{ success: boolean; message: string }> {
  try {
    if (provider === 'openai') {
      const res = await fetch('https://api.openai.com/v1/models', {
        headers: { Authorization: `Bearer ${key}` },
      });
      if (res.ok) return { success: true, message: 'OpenAI connection successful!' };
      return { success: false, message: `OpenAI error: ${res.status} ${res.statusText}` };
    } else {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`
      );
      if (res.ok) return { success: true, message: 'Gemini connection successful!' };
      return { success: false, message: `Gemini error: ${res.status} ${res.statusText}` };
    }
  } catch {
    return { success: false, message: `Connection failed. Check your API key and network.` };
  }
}
