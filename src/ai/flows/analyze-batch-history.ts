'use server';

/**
 * @fileOverview A flow to analyze the history of a crop batch and provide insights for optimization.
 *
 * - analyzeBatchHistory - A function that analyzes the batch history.
 * - AnalyzeBatchHistoryInput - The input type for the analyzeBatchHistory function.
 * - AnalyzeBatchHistoryOutput - The return type for the analyzeBatchHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeBatchHistoryInputSchema = z.object({
  batchHistory: z.array(
    z.object({
      status: z.string().describe('The status of the batch at this stage.'),
      timestamp: z.string().describe('The timestamp of the status update.'),
      location: z.string().describe('The location of the batch at this stage.'),
      signature: z.string().describe('The digital signature of the status update.'),
    })
  ).describe('The history of the crop batch.'),
});
export type AnalyzeBatchHistoryInput = z.infer<typeof AnalyzeBatchHistoryInputSchema>;

const AnalyzeBatchHistoryOutputSchema = z.object({
  insights: z.string().describe('Insights and suggestions for optimizing supply chain practices and product quality.'),
});
export type AnalyzeBatchHistoryOutput = z.infer<typeof AnalyzeBatchHistoryOutputSchema>;

export async function analyzeBatchHistory(input: AnalyzeBatchHistoryInput): Promise<AnalyzeBatchHistoryOutput> {
  return analyzeBatchHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeBatchHistoryPrompt',
  input: {schema: AnalyzeBatchHistoryInputSchema},
  output: {schema: AnalyzeBatchHistoryOutputSchema},
  prompt: `You are an expert in agricultural supply chains. Analyze the following batch history and provide insights and suggestions for optimizing supply chain practices and product quality.

Batch History:
{{#each batchHistory}}
  - Status: {{status}}, Timestamp: {{timestamp}}, Location: {{location}}, Signature: {{signature}}
{{/each}}

Provide clear and actionable insights for the farmer to improve their practices.`,
});

const analyzeBatchHistoryFlow = ai.defineFlow(
  {
    name: 'analyzeBatchHistoryFlow',
    inputSchema: AnalyzeBatchHistoryInputSchema,
    outputSchema: AnalyzeBatchHistoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
