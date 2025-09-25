export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { problem } = req.body;

    if (!problem) {
      return res.status(400).json({ error: "Problem description is required" });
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
              content: `You are a coding mentor. Generate exactly 4 progressive hints for the given coding problem. Each hint should build upon the previous one:
            
            Level 1: Very general conceptual hint (what approach/data structure to consider)
            Level 2: More specific direction (algorithmic approach or key insight)
            Level 3: Detailed guidance with some implementation hints
            Level 4: Nearly complete solution with step-by-step approach
            
            Format your response as a JSON array with exactly 4 string elements.`,
            },
            {
              role: "user",
              content: `Problem: ${problem}`,
            },
          ],
          temperature: 0.7,
          max_tokens: 1000,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    let hints;
    try {
      hints = JSON.parse(content);
    } catch {
      // Fallback if JSON parsing fails
      hints = [
        "Think about what data structures and algorithms might be suitable for this problem.",
        "Consider the time and space complexity requirements and choose an appropriate approach.",
        "Break down the problem into smaller sub-problems and identify the key operations needed.",
        "Implement a step-by-step solution, handling edge cases and optimizing where possible.",
      ];
    }

    if (!Array.isArray(hints) || hints.length !== 4) {
      throw new Error("Invalid hints format");
    }

    res.status(200).json({ hints });
  } catch (error) {
    console.error("Hints API error:", error);
    res.status(500).json({ error: "Failed to generate hints" });
  }
}
