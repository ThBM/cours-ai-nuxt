import { google } from "@ai-sdk/google";
import { mistral } from "@ai-sdk/mistral";
import { convertToModelMessages, streamText } from "ai";
import z from "zod";

export default defineEventHandler(async (event) => {
  const { messages } = await readBody(event);

  const stream = streamText({
    // model: google("gemini-2.5-flash"),
    model: mistral("mistral-small-latest"),
    prompt: await convertToModelMessages(messages),
  });

  return stream.toUIMessageStreamResponse();
});
