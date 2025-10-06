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
import { products } from '@/lib/products';

const getProductsTool = ai.defineTool(
  {
    name: 'getProducts',
    description: 'Get a list of available Ayurvedic wellness products.',
    outputSchema: z.any(),
  },
  async () => {
    return products.map(p => ({
      name: p.name,
      description: p.description,
      slug: p.slug
    }));
  }
);


const GenerateWellnessTipContentInputSchema = z.object({
  topic: z.string().describe('The health concern or topic from the user. For example, "acid reflux", "joint pain", or "how to improve sleep".'),
  tone: z.string().describe('The desired tone for the response (e.g., informative, friendly, professional).').optional(),
});
export type GenerateWellnessTipContentInput = z.infer<typeof GenerateWellnessTipContentInputSchema>;

const GenerateWellnessTipContentOutputSchema = z.object({
  title: z.string().describe('An appropriate title for the wellness advice, based on the user\'s topic.'),
  causation: z.string().describe("A brief explanation of the likely causes and Ayurvedic perspective (if applicable) behind the user's health concern."),
  remedies: z.string().describe("Actionable home remedies, lifestyle adjustments, or precautionary measures the user can take. This should be formatted as a list."),
  productSuggestions: z.array(z.object({
    name: z.string().describe("The name of the suggested product."),
    reason: z.string().describe("A brief explanation for why this product is being recommended for the user's specific problem."),
    slug: z.string().describe("The product slug for linking to the product page."),
  })).describe("A list of 1-2 highly relevant products from the available tool that can help with the user's concern."),
  cta: z.string().describe("A concluding call-to-action that encourages the user to purchase the suggested products from the website or contact for more information.")
});
export type GenerateWellnessTipContentOutput = z.infer<typeof GenerateWellnessTipContentOutputSchema>;

export async function generateWellnessTipContent(input: GenerateWellnessTipContentInput): Promise<GenerateWellnessTipContentOutput> {
  return generateWellnessTipContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWellnessTipContentPrompt',
  input: {schema: GenerateWellnessTipContentInputSchema},
  output: {schema: GenerateWellnessTipContentOutputSchema},
  tools: [getProductsTool],
  prompt: `You are an expert Ayurvedic wellness advisor for a company called Shreevatsa Ayur Wellness.
A customer is asking for advice about a health concern. Your goal is to provide a helpful, comprehensive response that also strongly encourages them to purchase relevant products from the website.

Your response must be structured in the following way:
1.  **Causation**: Briefly explain the potential causes of their problem from both a modern and an Ayurvedic perspective. Keep it simple and easy to understand.
2.  **Remedies**: Provide a list of simple, actionable home remedies and precautionary care tips.
3.  **Product Suggestions**: Based on the user's topic and the available products from the \`getProducts\` tool, identify one or two of the MOST relevant products. For each product, explain exactly why it would help with their specific issue.
4.  **Call to Action (CTA)**: End with a clear and encouraging call to action. Tell the user they can find these products on the website for purchase, and invite them to contact the wellness center for more personalized advice.

User's health concern: {{{topic}}}
Desired tone: {{{tone}}}

Generate the response.`, 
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
