import { ollama } from 'ai-sdk-ollama';
import { streamText, convertToModelMessages } from 'ai';

export async function POST(req: Request) {
    const { messages } = await req.json();

    // 1. REMOVE the 'await' here!
    const result = streamText({
        model: ollama('llama3.2'),
        messages: await convertToModelMessages(messages),
    });

    // 2. Use toDataStreamResponse to match the useChat hook protocol
    return result.toUIMessageStreamResponse();
}