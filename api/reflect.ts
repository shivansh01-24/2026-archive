// Vercel Serverless Function — Best Use of Google AI (Gemini API)
// Reads GEMINI_API_KEY from environment; falls back gracefully when unset.

const ARCHIVE_CONTEXT = `
Candidate: Shivansh Srivastava (@shivansh01-24), B.Tech CSE @ LPU (2024-2028).
2026 Verified Highlights:
- Published Chrome Extension 'Chinh' on Chrome Web Store (Manifest V3)
- 1st Rank Winner — Infosys College Hackathon
- 150+ LeetCode problems solved in C++ (handle 0777AJ)
- Oracle 2026 certifications: OCI AI Foundations & Data Platform
- Key projects: Tab Guardian (3D MV3 anti-distraction extension), ESP-EMO (ESP32 robot + OLED + WebSocket dashboard + Spotify/F1), CAREERFORGE, SafeCampus, NexaAuth, sillage3D
- Dec 2026 OSS: livekit/agents PR #9687 (all CI green), shogo-labs/shogo-ai PR #2532 (CLA signed), wxt-dev/wxt branches for #1674 & #1281
- Applied to MLH Fellowship Spring A 2027 (Dec 29, 2026)
- 2027 goals: LFX Mentorship Term 1 (Feb 3-16), GSoC 2027 (orgs Feb 18, proposals Mar 15-30), 5+ merged PRs, paid engineering internship, 350+ LeetCode.
`.trim();

const LOCAL_FALLBACKS: Record<string, string> = {
  recap:
    '2026 was the year Shivansh moved from building solo projects to shipping into the real world: publishing Chinh on the Chrome Web Store, winning 1st place at the Infosys College Hackathon, earning two Oracle OCI certs, tinkering with hardware on ESP-EMO, and ending December with live open-source PRs (including all-green CI on livekit/agents #9687) plus an MLH Fellowship application.',
  learned:
    'Across Manifest V3 extensions, WebSocket hardware dashboards, and real-time voice-agent PRs, the biggest lesson of 2026 was reading codebases and contributor rules before touching a line — reproducing bugs cleanly, writing regression tests, and stripping sensitive error payloads matter as much as shipping fast.',
  roadmap:
    'For Q1 2027, focus on conversion over volume: get livekit/agents #9687, shogo-ai #2532, and the two WXT branches across the finish line, watch for MLH Fellowship Spring A updates, and put 2–3 focused PRs into one GSoC/LFX target org before the February deadlines.',
  stack:
    'The thread connecting everything in 2026 is real-time interactive tooling: Chrome MV3 + TypeScript/React on the client, WebSockets & ESP32 on the edge, Python/Node for AI agent infrastructure, and C++ DSA keeping fundamentals sharp.',
};

interface VercelRequest {
  method?: string;
  body?: { mode?: string; prompt?: string };
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const mode = typeof req.body?.mode === 'string' ? req.body.mode : 'recap';
  const customPrompt =
    typeof req.body?.prompt === 'string' ? req.body.prompt.trim().slice(0, 300) : '';

  const fallbackText =
    LOCAL_FALLBACKS[mode] ??
    '2026 bridged browser extensions, hardware dashboards, and open-source AI agent infrastructure — setting up a focused push into GSoC 2027, LFX, and paid engineering work.';

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({
      source: 'local-fallback',
      model: 'archive-static',
      text: fallbackText,
    });
  }

  const taskMap: Record<string, string> = {
    recap: 'Write a crisp, authentic 2-3 sentence 2026 builder recap in third person or direct warm tone.',
    learned: 'Summarize the 2-3 biggest engineering lessons visible from these 2026 builds and OSS PRs.',
    roadmap: 'Give a concrete, realistic 3-step Q1 2027 action plan grounded strictly in these facts.',
    stack: 'Explain what connects the projects across browser extensions, hardware, full-stack, and voice AI.',
  };

  const userTask = customPrompt || taskMap[mode] || taskMap.recap;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are powering the Google AI reflection card inside Shivansh's 2026 New Year Archive. Stay strictly grounded in the facts below; never invent metrics, awards, or dates. Keep your answer concise (max 90 words), plain, and natural.\n\nARCHIVE FACTS:\n${ARCHIVE_CONTEXT}\n\nPROMPT:\n${userTask}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.5,
            maxOutputTokens: 200,
          },
        }),
      },
    );

    if (!response.ok) {
      return res.status(200).json({
        source: 'local-fallback',
        model: 'archive-static',
        text: fallbackText,
      });
    }

    const data = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    if (!text) {
      return res.status(200).json({
        source: 'local-fallback',
        model: 'archive-static',
        text: fallbackText,
      });
    }

    return res.status(200).json({
      source: 'gemini',
      model: 'gemini-2.5-flash',
      text,
    });
  } catch {
    return res.status(200).json({
      source: 'local-fallback',
      model: 'archive-static',
      text: fallbackText,
    });
  }
}
