import { deepinfra } from "@ai-sdk/deepinfra";
import { streamText } from "ai";
import { DEEPINFRA_API_KEY } from '$env/static/private';

export async function POST({ request }) {
  const { prompt } = await request.json();

  const result = streamText({
    model: deepinfra("deepseek-ai/DeepSeek-R1-Turbo", {
      apiKey: DEEPINFRA_API_KEY,
    }),
    prompt: prompt || "Hello, how are you?",
  });

  return result.toDataStreamResponse();
}
