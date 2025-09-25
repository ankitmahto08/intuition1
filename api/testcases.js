export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { problem, code } = req.body;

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
              content: `You are a test case generation expert. Generate comprehensive test cases for the given problem. Include:

            1. Sample test cases (2-3) - basic functionality
            2. Edge cases (2-3) - boundary conditions, special cases
            3. Stress test cases (1-2) - large inputs, performance testing

            Format your response as a JSON object with property:
            - testCases: array of objects, each with:
              - type: string ("Sample", "Edge", or "Stress")
              - input: string (the input for the test)
              - expectedOutput: string (expected result)
              - description: string (what this test case verifies)

            Make test cases realistic and comprehensive.`,
            },
            {
              role: "user",
              content: `Problem: ${problem}${code ? `\n\nCode: ${code}` : ""}`,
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

    let result;
    try {
      result = JSON.parse(content);
    } catch {
      // Fallback if JSON parsing fails
      result = {
        testCases: [
          {
            type: "Sample",
            input: "Basic input case",
            expectedOutput: "Expected output",
            description: "Basic functionality test",
          },
          {
            type: "Edge",
            input: "Edge case input",
            expectedOutput: "Expected edge output",
            description: "Boundary condition test",
          },
        ],
      };
    }

    // Validate the response structure
    if (!result.testCases || !Array.isArray(result.testCases)) {
      result.testCases = [];
    }

    // Validate each test case
    result.testCases = result.testCases.filter(
      (testCase) =>
        typeof testCase === "object" &&
        testCase.type &&
        testCase.input &&
        testCase.expectedOutput &&
        testCase.description
    );

    res.status(200).json(result);
  } catch (error) {
    console.error("Test cases API error:", error);
    res.status(500).json({ error: "Failed to generate test cases" });
  }
}
