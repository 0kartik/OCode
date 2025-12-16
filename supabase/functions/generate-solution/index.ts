import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ProblemInput {
  problem: string;
  language: string;
  optimizationPriority: 'time' | 'space' | 'readability';
  useCase: 'interview' | 'learning' | 'production';
}

interface CodeSolution {
  approach: string;
  timeComplexity: string;
  spaceComplexity: string;
  code: string;
  tradeoffs: string;
}

const SYSTEM_PROMPT = `You are an expert software engineer.
You always generate deterministic, optimized, and explainable solutions.
You never produce multiple alternative solutions.
You strictly follow the user-selected constraints.
You explain trade-offs clearly.

You must respond in this exact JSON format:
{
  "approach": "brief explanation of the approach",
  "timeComplexity": "O(...)",
  "spaceComplexity": "O(...)",
  "code": "the complete code solution",
  "tradeoffs": "explanation of what was optimized and what was sacrificed"
}`;

function buildUserPrompt(input: ProblemInput): string {
  const priorityDescriptions = {
    time: 'Time Efficiency (optimize for faster execution)',
    space: 'Space Efficiency (optimize for lower memory usage)',
    readability: 'Code Readability (optimize for maintainability and clarity)',
  };

  const useCaseDescriptions = {
    interview: 'Interview (focus on clarity and common patterns)',
    learning: 'Learning (focus on educational value and understanding)',
    production: 'Production (focus on robustness and best practices)',
  };

  return `Problem:
${input.problem}

Programming Language:
${input.language}

Optimization Priority:
${priorityDescriptions[input.optimizationPriority]}

Use Case:
${useCaseDescriptions[input.useCase]}

Instructions:
- Provide a single best approach based on the given constraints.
- Explain the approach briefly.
- Include time and space complexity.
- Write clean, production-quality code.
- Clearly mention trade-offs.
- Do NOT provide multiple solutions.
- Respond with valid JSON only.`;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const input: ProblemInput = await req.json();

    const openaiApiKey = Deno.env.get('OPENAI_API_KEY');
    
    if (!openaiApiKey) {
      return new Response(
        JSON.stringify({ error: 'OpenAI API key not configured. Please set up your API key in Supabase Edge Function secrets.' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const userPrompt = buildUserPrompt(input);

    const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openaiApiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.1,
        response_format: { type: 'json_object' },
      }),
    });

    if (!openaiResponse.ok) {
      const errorData = await openaiResponse.text();
      console.error('OpenAI API error:', errorData);
      throw new Error('Failed to generate solution from AI');
    }

    const openaiData = await openaiResponse.json();
    const solution: CodeSolution = JSON.parse(openaiData.choices[0].message.content);

    return new Response(
      JSON.stringify(solution),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  }
});