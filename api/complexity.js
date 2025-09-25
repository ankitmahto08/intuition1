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
              content: `You are a complexity analysis expert. Analyze the given code and provide:

            1. Time complexity in Big O notation with explanation
            2. Space complexity in Big O notation with explanation  
            3. Optimization suggestions (if any)

            Format your response as a JSON object with properties:
            - timeComplexity: string (e.g., "O(n)", "O(log n)", etc.)
            - spaceComplexity: string (e.g., "O(1)", "O(n)", etc.)
            - optimizations: array of strings (suggestions for improvement)

            Be accurate with the complexity analysis and provide practical optimization advice.`,
            },
            {
              role: "user",
              content: `Please analyze the time and space complexity of this code and suggest optimizations:\n\n${code}`,
            },
          ],
          temperature: 0.2,
          max_tokens: 800,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    let analysis;
    try {
      analysis = JSON.parse(content);
    } catch {
      // Fallback if JSON parsing fails
      analysis = {
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        optimizations: [
          "Consider reviewing the algorithm for potential improvements.",
        ],
      };
    }

    // Validate the response structure
    if (!analysis.timeComplexity) analysis.timeComplexity = "O(n)";
    if (!analysis.spaceComplexity) analysis.spaceComplexity = "O(1)";
    if (!Array.isArray(analysis.optimizations)) analysis.optimizations = [];

    res.status(200).json(analysis);
  } catch (error) {
    console.error("Complexity API error:", error);
    res.status(500).json({ error: "Failed to analyze complexity" });
  }
}
