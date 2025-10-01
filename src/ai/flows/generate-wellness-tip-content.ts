'use server';

/**
 * @fileOverview An AI tool to generate content for the wellness tips section.
 *
 * - generateWellnessTipContent - A function that handles the generation of wellness tip content.
 * - GenerateWellnessTipContentInput - The input type for the generateWellnessTipContent function.
 * - GenerateWellnessTipContentOutput - The return type for the generateWellnessTipContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWellnessTipContentInputSchema = z.object({
  topic: z.string().describe('The topic of the wellness tip.'),
  tone: z.string().describe('The tone of the wellness tip (e.g., informative, friendly, professional).').optional(),
  length: z.string().describe('The desired length of the wellness tip (e.g., short, medium, long).').optional(),
});
export type GenerateWellnessTipContentInput = z.infer<typeof GenerateWellnessTipContentInputSchema>;

const GenerateWellnessTipContentOutputSchema = z.object({
  title: z.string().describe('The title of the wellness tip.'),
  content: z.string().describe('The generated content for the wellness tip.'),
});
export type GenerateWellnessTipContentOutput = z.infer<typeof GenerateWellnessTipContentOutputSchema>;

export async function generateWellnessTipContent(input: GenerateWellnessTipContentInput): Promise<GenerateWellnessTipContentOutput> {
  return generateWellnessTipContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWellnessTipContentPrompt',
  input: {schema: GenerateWellnessTipContentInputSchema},
  output: {schema: GenerateWellnessTipContentOutputSchema},
  prompt: `You are a wellness content generator. Generate engaging and informative content for a wellness tip.

Topic: {{{topic}}}
Tone: {{{tone}}}
Length: {{{length}}}

Content:`, 
});

const generateWellnessTipContentFlow = ai.defineFlow(
  {
    name: 'generateWellnessTipContentFlow',
    inputSchema: GenerateWellnessTipContentInputSchema,
    outputSchema: GenerateWellnessTipContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
