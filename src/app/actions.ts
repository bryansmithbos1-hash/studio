"use server";

import {
  automateGameplayBot,
  AutomateGameplayBotInput,
} from "@/ai/flows/automate-gameplay-bot";
import {
  provideStrategicTips,
  StrategicTipsInput,
} from "@/ai/flows/provide-strategic-tips";

export async function getAIPlayerProfiles(
  input: AutomateGameplayBotInput
) {
  try {
    const output = await automateGameplayBot(input);
    // The new flow returns a single bot, but the dashboard expects an array.
    // Wrap the single bot in an array to maintain compatibility.
    // The name, description, and strategy fields map correctly.
    const profile = {
        name: output.bot.name,
        description: output.bot.description,
        strategy: output.bot.grindingStrategy,
    };
    return { success: true, profiles: [profile] };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to generate AI bot profile." };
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
