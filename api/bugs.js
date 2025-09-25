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
              content: `You are a code debugging expert. Analyze the given code for potential bugs, logic errors, syntax issues, and common pitfalls. For each bug found, provide:

            1. The approximate line number (if identifiable)
            2. A clear description of the issue
            3. A suggested fix

            Format your response as a JSON array where each element is an object with properties:
            - line: number (approximate line where the issue occurs, use 1 if unsure)
            - issue: string (description of the bug)
            - fix: string (suggested solution)

            If no obvious bugs are found, return an empty array.`,
            },
            {
              role: "user",
              content: `Please analyze this code for bugs:\n\n${code}`,
            },
          ],
          temperature: 0.2,
          max_tokens: 1000,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    let bugs;
    try {
      bugs = JSON.parse(content);
    } catch {
      // Fallback if JSON parsing fails
      bugs = [];
    }

    if (!Array.isArray(bugs)) {
      bugs = [];
    }

    // Validate bug objects
    bugs = bugs.filter(
      (bug) => typeof bug === "object" && bug.line && bug.issue && bug.fix
    );

    res.status(200).json({ bugs });
  } catch (error) {
    console.error("Bugs API error:", error);
    res.status(500).json({ error: "Failed to analyze code for bugs" });
  }
}
