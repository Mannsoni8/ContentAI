import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { prisma } from "../lib/db.js";

const llm = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  temperature: 0,
  maxRetries: 2,
});

const contentPrompt = {
  BLOG: `Write a detailed, engaging, SEO-friendly blog post.
Include a title, introduction, headings, and conclusion.`,

  YOUTUBE_DESCRIPTION: `Write an engaging YouTube video description.
Include a strong hook, summary, relevant keywords, and call to action.`,

  SOCIAL_CAPTION: `Write an engaging Instagram caption.
Include a strong hook, readable formatting, and relevant hashtags.`,
};

export const generateContent = async (req, res) => {
  try {
    const { topic, type, keywords = "", instructions = "" } = req.body;

    if (!contentPrompt[type] || !topic?.trim()) {
      return res.status(400).json({
        success: false,
        message: "valid content type and topic is required",
      });
    }
    if (!req.userId) {
      return res
        .status(400)
        .json({ success: false, message: "Authentication required" });
    }
    const prompt = `
${contentPrompt[type]}

Topic: ${topic.trim()}
Keywords: ${keywords.trim() || "Choose relevant keywords"}
Additional instructions: ${instructions.trim() || "None"}

Important rules:
1. Return only the final, ready-to-publish content.
2. Never output raw Markdown formatting symbols such as **, *, or escaped symbols like \\*.
3. For YouTube descriptions and Instagram captions, include relevant hashtags at the end.
4. Keep the content relevant to the selected platform.
5. Do not include explanations about how the content was generated.
`;

    const response = await llm.invoke(prompt);

    const generatedText =
      typeof response.content === "string"
        ? response.content.trim()
        : response.content
            .filter((item) => item.type === "text")
            .map((item) => item.text)
            .join("\n")
            .trim();
    if (!generatedText) {
      return res
        .status(502)
        .json({ success: false, message: "Gemini returned empty content." });
    }

    const savedContent = await prisma.generatedContent.create({
      data: {
        title: topic.trim(),
        prompt,
        content: generatedText,
        type,
        userId: req.userId,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Content generated successfully",
      content: savedContent.content,
      generateContent: savedContent,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Failed to generate content. Please try again",
    });
  }
};

export const getMyContent = async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = 5;
    const skip = (page - 1) * limit;

    const contents = await prisma.generatedContent.findMany({
      where: {
        userId: req.userId,
      },
      orderBy: {
        createdAt: "desc",
      },
      skip,
      take: limit,
    });

    const totalContent = await prisma.generatedContent.count({
      where: {
        userId: req.userId,
      },
    });

    return res.status(200).json({
      success: true,
      contents,
      currentPage: page,
      totalPages: Math.ceil(totalContent / limit),
      totalContent,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch generate content.",
    });
  }
};
