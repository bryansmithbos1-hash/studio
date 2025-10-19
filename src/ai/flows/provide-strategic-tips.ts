/**
 * @fileOverview Provides AI-generated strategic tips and movement suggestions during gameplay.
 *
 * - provideStrategicTips - A function that generates strategic tips for a given game state.
 * - StrategicTipsInput - The input type for the provideStrategicTips function.
 * - StrategicTipsOutput - The return type for the provideStrategicTips function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StrategicTipsInputSchema = z.object({
  gameName: z.string().describe('The name of the game.'),
  gameState: z.string().describe('The current state of the game as a JSON string.'),
  playerProfile: z.string().describe('The player profile as a JSON string.'),
});
export type StrategicTipsInput = z.infer<typeof StrategicTipsInputSchema>;

const StrategicTipsOutputSchema = z.object({
  strategicTips: z.array(
    z.string().describe('A strategic tip or movement suggestion for the game.')
  ),
});
export type StrategicTipsOutput = z.infer<typeof StrategicTipsOutputSchema>;

export async function provideStrategicTips(input: StrategicTipsInput): Promise<StrategicTipsOutput> {
  return provideStrategicTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'strategicTipsPrompt',
  input: {schema: StrategicTipsInputSchema},
  output: {schema: StrategicTipsOutputSchema},
  prompt: `You are an expert game strategist. Provide strategic tips and movement suggestions for the game {{gameName}}, given the current game state and player profile.

Game State: {{{gameState}}}
Player Profile: {{{playerProfile}}}

Provide a few concise tips to improve the player's strategy and decision-making.`,
});

const provideStrategicTipsFlow = ai.defineFlow(
  {
    name: 'provideStrategicTipsFlow',
    inputSchema: StrategicTipsInputSchema,
    outputSchema: StrategicTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
