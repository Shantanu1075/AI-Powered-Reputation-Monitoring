import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

const buildRefinementPrompt = (analysis) => {
  const complaintsStr = analysis.top_complaints?.join(", ") || "None identified";
  const complimentsStr = analysis.top_compliments?.join(", ") || "None identified";
  const currentRecommendations = analysis.recommendations?.join("\n") || "None";

  return `You are a Business Consultant refining operational recommendations.

Current Analysis:
- Sentiment: ${analysis.sentiment}
- Top Complaints: ${complaintsStr}
- Top Compliments: ${complimentsStr}
- Existing Recommendations: ${currentRecommendations}

Refine and enhance these recommendations:
1. Make them MORE specific and actionable
2. Based on the complaints and compliments above
3. Each should address a real pattern
4. Include expected impact or benefit
5. Keep them concise (1-2 lines each)

Return ONLY valid JSON:
{
  "recommendations": [
    "recommendation 1",
    "recommendation 2",
    "recommendation 3"
  ]
}

Return ONLY the JSON object, no other text.`;
};

export const generateRecommendations = async (analysis) => {
  if (!genAI || !analysis) {
    return generateFallbackRecommendations(analysis);
  }

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini",
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const prompt = buildRefinementPrompt(analysis);
    console.log("📤 Refining recommendations with Gemini...");

    const result = await model.generateContent(prompt);
    const text = await result.response.text();

    console.log("📥 Gemini recommendations received");
    const parsed = JSON.parse(text);

    return Array.isArray(parsed.recommendations) ? parsed.recommendations : generateFallbackRecommendations(analysis);
  } catch (error) {
    console.error("❌ Recommendation service error:", error.message);
    return generateFallbackRecommendations(analysis);
  }
};

const generateFallbackRecommendations = (analysis) => {
  const recommendations = [];

  if (!analysis) {
    return ["Monitor customer feedback regularly", "Maintain service consistency"];
  }

  // Pattern-based fallback recommendations
  if (analysis.top_complaints && analysis.top_complaints.length > 0) {
    const complaint = analysis.top_complaints[0];
    if (complaint.toLowerCase().includes("slow") || complaint.toLowerCase().includes("wait")) {
      recommendations.push("Optimize operations to reduce wait times");
    } else if (complaint.toLowerCase().includes("service")) {
      recommendations.push("Enhance staff training on customer service");
    } else if (complaint.toLowerCase().includes("quality")) {
      recommendations.push("Implement quality control measures");
    } else {
      recommendations.push(`Address: ${complaint}`);
    }
  }

  if (analysis.top_compliments && analysis.top_compliments.length > 0) {
    const compliment = analysis.top_compliments[0];
    if (compliment.toLowerCase().includes("service")) {
      recommendations.push("Highlight excellent service in marketing");
    } else if (compliment.toLowerCase().includes("quality")) {
      recommendations.push("Maintain current quality standards");
    } else if (compliment.toLowerCase().includes("location") || compliment.toLowerCase().includes("ambience")) {
      recommendations.push("Leverage positive ambiance in promotional content");
    } else {
      recommendations.push(`Continue strength: ${compliment}`);
    }
  }

  if (analysis.sentiment === "negative") {
    recommendations.push("Implement customer recovery program for negative experiences");
  } else if (analysis.sentiment === "positive") {
    recommendations.push("Leverage positive sentiment in customer testimonials");
  }

  return recommendations.length > 0 ? recommendations : ["Monitor feedback regularly", "Maintain service consistency"];
};
