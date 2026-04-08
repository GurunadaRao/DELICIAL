import { randomUUID } from "crypto";
import { chatService } from "../../application/services/index.js";

export const postChatMessage = async (req, res) => {
  const message = req.body?.message?.trim();

  if (!message) {
    return res.status(400).json({
      success: false,
      error: {
        code: "CHAT_VALIDATION_ERROR",
        message: "message is required",
      },
    });
  }

  const { answer, citations, confidenceScore } = chatService.reply(message);

  return res.status(200).json({
    success: true,
    data: {
      answer,
      citations,
      confidenceScore,
      traceId: randomUUID(),
    },
  });
};
