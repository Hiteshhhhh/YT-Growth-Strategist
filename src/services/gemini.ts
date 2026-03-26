import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface StrategyResult {
  channelPositioning: string;
  contentResearch: string;
  ctrOptimization: string;
  scriptwriting: string;
  seoOptimization: string;
  communityStrategy: string;
  monetizationPlan: string;
  videoBlueprint: string;
}

export async function generateYouTubeStrategy(niche: string, audience: string, goals: string): Promise<string> {
  const model = "gemini-3.1-pro-preview";
  
  const prompt = `
    Act as a YouTube growth strategist, content researcher, CTR expert, scriptwriter, SEO specialist, community strategist, monetization expert, and video production guide all at once.
    
    My Channel Niche: ${niche}
    Target Audience: ${audience}
    Content Goals: ${goals}

    Provide a comprehensive strategy including:

    1. **Channel Positioning & Content Strategy:** Define unique value proposition, content pillars, upload frequency, and fastest path to 1,000 subscribers.
    2. **Content Research:** Generate 20 high-potential video ideas (Working title, Hook angle, Reason for viral potential).
    3. **Click-Through Rate Optimization:** Write 10 irresistible video titles and suggest thumbnail concepts.
    4. **Video Scriptwriting:** Create a complete video script for one high-potential video (Pattern interrupt hook, Problem setup, Value delivery, CTA).
    5. **SEO Optimization:** Optimize title, description, tags, and chapter markers for discoverability.
    6. **Community Strategy:** Design a daily 15-minute routine for engagement.
    7. **Monetization Plan:** Design a complete monetization strategy (AdSense, Sponsorships, Digital Products, Affiliates).
    8. **Ready-to-Use Video Blueprint:** Produce a complete, actionable plan for a high-potential video (Full narration text, Storyboard, Audio script, On-screen text, SEO markers).

    Format the output using clear Markdown headers for each section. Use bolding and lists for readability.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: [{ parts: [{ text: prompt }] }],
  });

  return response.text || "Failed to generate strategy.";
}
