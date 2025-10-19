'use server';

/**
 * @fileOverview AI player profile generation flow.
 *
 * - generateAIPlayerProfiles - A function that generates AI player profiles.
 * - GenerateAIPlayerProfilesInput - The input type for the generateAIPlayerProfiles function.
 * - GenerateAIPlayerProfilesOutput - The return type for the generateAIPlayerProfiles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAIPlayerProfilesInputSchema = z.object({
  gameName: z.string().describe('The name of the game for which to generate player profiles.'),
  numberOfProfiles: z
    .number()
    .min(1)
    .max(5)
    .describe('The number of AI player profiles to generate.'),
  profileDescription: z.string().optional().describe('Additional description for the AI player profiles, such as play style or difficulty.'),
});
export type GenerateAIPlayerProfilesInput = z.infer<typeof GenerateAIPlayerProfilesInputSchema>;

const GenerateAIPlayerProfilesOutputSchema = z.object({
  profiles: z.array(
    z.object({
      name: z.string().describe('The name of the AI player.'),
      description: z.string().describe('A detailed description of the AI player profile.'),
      strategy: z.string().describe('The typical strategies used by this AI player.'),
    })
  ).describe('An array of AI player profiles.'),
});
export type GenerateAIPlayerProfilesOutput = z.infer<typeof GenerateAIPlayerProfilesOutputSchema>;

export async function generateAIPlayerProfiles(
  input: GenerateAIPlayerProfilesInput
): Promise<GenerateAIPlayerProfilesOutput> {
  return generateAIPlayerProfilesFlow(input);
}

const generateAIPlayerProfilesPrompt = ai.definePrompt({
  name: 'generateAIPlayerProfilesPrompt',
  input: {schema: GenerateAIPlayerProfilesInputSchema},
  output: {schema: GenerateAIPlayerProfilesOutputSchema},
  prompt: `You are an AI that generates player profiles for a given game.

  Game Name: {{{gameName}}}
  Number of Profiles: {{{numberOfProfiles}}}
  Additional Description: {{profileDescription}}

  Generate {{numberOfProfiles}} AI player profiles for the game "{{{gameName}}}". Each profile should include a name, a detailed description, and their typical strategies.  The profileDescription, if provided, gives guidance on the type of profile desired.
  Ensure the profiles are diverse and offer different challenges or team dynamics.

  Format the output as a JSON array of player profiles. Make sure all fields are filled.

  Here's the format:
  {
    "profiles": [
      {
        "name": "PlayerName1",
        "description": "Detailed description of PlayerName1",
        "strategy": "Typical strategies used by PlayerName1"
      },
      {
        "name": "PlayerName2",
        "description": "Detailed description of PlayerName2",
        "strategy": "Typical strategies used by PlayerName2"
      }
    ]
  }`,
});

const generateAIPlayerProfilesFlow = ai.defineFlow(
  {
    name: 'generateAIPlayerProfilesFlow',
    inputSchema: GenerateAIPlayerProfilesInputSchema,
    outputSchema: GenerateAIPlayerProfilesOutputSchema,
  },
  async input => {
    const {output} = await generateAIPlayerProfilesPrompt(input);
    return output!;
  }
);
