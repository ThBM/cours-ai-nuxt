import { google } from "@ai-sdk/google";
import { generateText } from "ai";
import z from "zod";

export default defineEventHandler(async (event) => {
  const { message } = await readValidatedBody(
    event,
    z.object({
      message: z.string(),
    }).parse,
  );

  const { text } = await generateText({
    model: google("gemini-2.5-flash"),
    prompt: message,
  });

  return { text };
});
