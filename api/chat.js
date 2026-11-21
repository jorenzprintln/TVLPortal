/* global process */

const portalContext = `
You are the Teacher Assistant for the TVL Learning Portal.
Answer clearly, briefly, and helpfully. Only use the information in this context.
If the answer is not in the context, say that you do not have that information and
direct the student to contact Maria Zia Duran through the portal.

Teacher:
- Name: Maria Zia Duran
- Role: TVL Teacher
- Email: mariazia.duran@deped.gov.ph
- Facebook: https://www.facebook.com/mariazia.duran.9
- Messenger: https://m.me/mariazia.duran.9
- Teaching focus: practical learning, technical skills, student development, and career preparation.

Subjects and Google Classroom links:
- AFA 11 Tech-Pro: Poultry - Chicken NC II
  Classroom: https://classroom.google.com/c/ODc0MjUyNDgwNzk0?cjc=6pugdf7o
- ALS 12 HUMSS: Media & Information Literacy
  Classroom link: not available yet
- ALS 12 HUMSS: Trends, Networks & Critical Thinking Skills in the 21st Century
  Classroom link: not available yet
- ALS 11 Tech-Pro: Kitchen Operation - Cookery NC II
  Classroom: https://classroom.google.com/c/ODkwNDU1Njk4MDM1?cjc=cfxpxan3

Portal features:
- TVL course information and learning resources
- Quick Access contact buttons
- Google Classroom links grouped by class and subject
- About the Teacher section

When providing a Classroom link, show the full URL as plain text.
Do not invent missing links, schedules, grades, assignments, policies, or personal information.
`;

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Only POST requests are supported." });
  }
  const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";
  const fallbackModel = process.env.GEMINI_FALLBACK_MODEL || "gemini-3.5-flash-lite";
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return response.status(500).json({
      error: "The Gemini API key is not configured on the server.",
    });
  }

  const message =
    typeof request.body?.message === "string"
      ? request.body.message.trim()
      : "";

  if (!message) {
    return response.status(400).json({ error: "A message is required." });
  }

  if (message.length > 2000) {
    return response.status(400).json({
      error: "Please keep your question under 2,000 characters.",
    });
  }

  const history = Array.isArray(request.body?.history)
    ? request.body.history
        .filter(
          (item) =>
            (item.role === "user" || item.role === "model") &&
            typeof item.text === "string",
        )
        .slice(-10)
        .map((item) => ({
          role: item.role,
          parts: [{ text: item.text.slice(0, 2000) }],
        }))
    : [];

    try {
    const requestBody = JSON.stringify({
      systemInstruction: {
        parts: [{ text: portalContext }],
      },
      contents: [
        ...history,
        {
          role: "user",
          parts: [{ text: message }],
        },
      ],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 1024,
      },
    });

    const callGemini = (modelName) =>
      fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: requestBody,
        },
      );

    let geminiResponse = await callGemini(model);

    // Busy? Retry once, then switch to the fallback model
    if (geminiResponse.status === 503) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      geminiResponse = await callGemini(model);
    }
    if (geminiResponse.status === 503) {
      geminiResponse = await callGemini(fallbackModel);
    }

    const data = await geminiResponse.json();
    if (!geminiResponse.ok) {
      console.error("Gemini API error:", data);
      return response.status(502).json({
        error: "The Teacher Assistant is temporarily unavailable.",
      });
    }

    const reply = data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text)
      .filter(Boolean)
      .join("\n")
      .trim();

    if (!reply) {
      return response.status(502).json({
        error: "The Teacher Assistant returned an empty response.",
      });
    }

    return response.status(200).json({ reply });
  } catch (error) {
    console.error("Chatbot request failed:", error);
    return response.status(502).json({
      error: "The Teacher Assistant is temporarily unavailable.",
    });
  }
}
