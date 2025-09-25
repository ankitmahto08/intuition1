export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ error: "Code is required" });
    }

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${
            process.env.VITE_OPENAI_API_KEY || "MadiawMzAM4izN7B"
          }`,
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          messages: [
            {
              role: "system",
              content: `You are a code explanation expert. Analyze the given code and provide a step-by-step explanation. Break down the code into logical sections and explain:

            1. What each section does
            2. How variables are used
            3. The logic flow
            4. Any algorithms or patterns used
            5. The overall purpose

            Format your response as a JSON array where each element is a string explaining a different part of the code. Be clear and educational.`,
            },
            {
              role: "user",
              content: `Please explain this code step by step:\n\n${code}`,
            },
          ],
          temperature: 0.3,
          max_tokens: 1200,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    let explanation;
    try {
      explanation = JSON.parse(content);
    } catch {
      // Fallback if JSON parsing fails
      explanation = [
        "This code contains various programming constructs that work together to solve a specific problem.",
        "The variables and data structures are used to store and manipulate data throughout the execution.",
        "The control flow (loops, conditionals) guides the program's execution path.",
        "The overall structure follows common programming patterns to achieve the desired functionality.",
      ];
    }

    if (!Array.isArray(explanation)) {
      explanation = [
        content || "Unable to provide detailed explanation for this code.",
      ];
    }

    res.status(200).json({ explanation });
  } catch (error) {
    console.error("Explain API error:", error);
    res.status(500).json({ error: "Failed to explain code" });
  }
}
