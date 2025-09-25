const API_BASE_URL = import.meta.env.PROD ? 'https://your-domain.vercel.app' : 'http://localhost:3000';

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

export const apiCall = async <T>(endpoint: string, data: any): Promise<ApiResponse<T>> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return { data: result };
  } catch (error) {
    console.error(`API call to ${endpoint} failed:`, error);
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
};

export const hintsAPI = {
  generateHints: (problem: string) => apiCall<{ hints: string[] }>('hints', { problem })
};

export const explainAPI = {
  explainCode: (code: string) => apiCall<{ explanation: string[] }>('explain', { code })
};

export const bugsAPI = {
  findBugs: (code: string) => apiCall<{ bugs: Array<{ line: number; issue: string; fix: string }> }>('bugs', { code })
};

export const complexityAPI = {
  analyzeComplexity: (code: string) => apiCall<{ timeComplexity: string; spaceComplexity: string; optimizations: string[] }>('complexity', { code })
};

export const testCasesAPI = {
  generateTestCases: (problem: string, code?: string) => apiCall<{ testCases: Array<{ type: string; input: string; expectedOutput: string; description: string }> }>('testcases', { problem, code })
};