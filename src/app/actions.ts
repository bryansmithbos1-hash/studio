"use server";

import {
  generateAIPlayerProfiles,
  GenerateAIPlayerProfilesInput,
} from "@/ai/flows/generate-ai-player-profiles";
import {
  provideStrategicTips,
  StrategicTipsInput,
} from "@/ai/flows/provide-strategic-tips";

export async function getAIPlayerProfiles(
  input: GenerateAIPlayerProfilesInput
) {
  try {
    const output = await generateAIPlayerProfiles(input);
    return { success: true, profiles: output.profiles };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to generate AI player profiles." };
  }
}

export async function getStrategicTips(input: StrategicTipsInput) {
  try {
    const output = await provideStrategicTips(input);
    return { success: true, tips: output.strategicTips };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to generate strategic tips." };
  }
}
