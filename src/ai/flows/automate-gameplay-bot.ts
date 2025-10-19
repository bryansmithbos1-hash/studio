'use server';

/**
 * @fileOverview AI gameplay bot generation flow.
 *
 * - automateGameplayBot - A function that generates an AI bot for automating gameplay.
 * - AutomateGameplayBotInput - The input type for the automateGameplayBot function.
 * - AutomateGameplayBotOutput - The return type for the automateGameplayBot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomateGameplayBotInputSchema = z.object({
  gameName: z.string().describe('The name of the game for which to generate the bot.'),
  botBehavior: z.string().optional().describe('The desired behavior for the bot, such as grinding for a specific resource or focusing on a certain type of task.'),
});
export type AutomateGameplayBotInput = z.infer<typeof AutomateGameplayBotInputSchema>;

const AutomateGameplayBotOutputSchema = z.object({
  bot: z.object({
    name: z.string().describe('The name of the AI bot.'),
    description: z.string().describe('A detailed description of the AI bot and its purpose.'),
    grindingStrategy: z.string().describe('The specific grinding or automation strategy the bot will use.'),
  }),
});
export type AutomateGameplayBotOutput = z.infer<typeof AutomateGameplayBotOutputSchema>;

export async function automateGameplayBot(
  input: AutomateGameplayBotInput
): Promise<AutomateGameplayBotOutput> {
  return automateGameplayBotFlow(input);
}

const automateGameplayBotPrompt = ai.definePrompt({
  name: 'automateGameplayBotPrompt',
  input: {schema: AutomateGameplayBotInputSchema},
  output: {schema: AutomateGameplayBotOutputSchema},
  prompt: `You are an AI that creates a profile for a bot that automates gameplay for a given game, specifically for "grinding" (performing repetitive tasks to gain resources or experience).

  Game Name: {{{gameName}}}
  Bot Behavior: {{{botBehavior}}}

  Generate one AI bot profile for the game "{{{gameName}}}". The profile must include a name, a detailed description of what it does, and the specific grinding strategy it will employ. The botBehavior, if provided, gives guidance on the type of bot desired.

  The bot should be designed to play the game automatically to achieve repetitive goals.

  Format the output as a JSON object with a single bot profile. Make sure all fields are filled.`,
});

const automateGameplayBotFlow = ai.defineFlow(
  {
    name: 'automateGameplayBotFlow',
    inputSchema: AutomateGameplayBotInputSchema,
    outputSchema: AutomateGameplayBotOutputSchema,
  },
  async input => {
    const {output} = await automateGameplayBotPrompt(input);
    return output!;
  }
);
