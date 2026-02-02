'use server';

/**
 * @fileOverview An AI-powered lender recommendation flow.
 *
 * - aiLenderRecommendation - A function that returns the lender recommendation.
 * - AiLenderRecommendationInput - The input type for the aiLenderRecommendation function.
 * - AiLenderRecommendationOutput - The return type for the aiLenderRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiLenderRecommendationInputSchema = z.object({
  loanAmount: z.number().describe('The amount of the loan requested.'),
  ficoScore: z.number().describe('The FICO score of the borrower.'),
  yearsInBusiness: z
    .number()
    .describe('The number of years the business has been in operation.'),
  industry: z.string().describe('The industry of the business.'),
  state: z.string().describe('The state in which the business operates.'),
  revenue: z.number().describe('The annual revenue of the business.'),
  paynetScore: z.number().describe('The PayNet score of the business.'),
  equipmentType: z.string().describe('The type of equipment being financed.'),
});
export type AiLenderRecommendationInput = z.infer<typeof AiLenderRecommendationInputSchema>;

const AiLenderRecommendationOutputSchema = z.object({
  recommendation: z
    .string()
    .describe('The AI-powered recommendation for the best lenders.'),
});
export type AiLenderRecommendationOutput = z.infer<typeof AiLenderRecommendationOutputSchema>;

export async function aiLenderRecommendation(
  input: AiLenderRecommendationInput
): Promise<AiLenderRecommendationOutput> {
  return aiLenderRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiLenderRecommendationPrompt',
  input: {schema: AiLenderRecommendationInputSchema},
  output: {schema: AiLenderRecommendationOutputSchema},
  prompt: `Based on the following loan application details, provide a concise recommendation (1-2 sentences) for the most suitable lenders:

Loan Amount: {{{loanAmount}}}
FICO Score: {{{ficoScore}}}
Years in Business: {{{yearsInBusiness}}}
Industry: {{{industry}}}
State: {{{state}}}
Revenue: {{{revenue}}}
PayNet Score: {{{paynetScore}}}
Equipment Type: {{{equipmentType}}}`,
});

const aiLenderRecommendationFlow = ai.defineFlow(
  {
    name: 'aiLenderRecommendationFlow',
    inputSchema: AiLenderRecommendationInputSchema,
    outputSchema: AiLenderRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
