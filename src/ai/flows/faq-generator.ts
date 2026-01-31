'use server';

/**
 * @fileOverview An AI agent that answers frequently asked questions about dental procedures, oral health, and clinic policies.
 *
 * - faqGenerator - A function that generates answers to FAQs.
 * - FAQGeneratorInput - The input type for the faqGenerator function.
 * - FAQGeneratorOutput - The return type for the faqGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FAQGeneratorInputSchema = z.object({
  question: z.string().describe('The question to be answered.'),
});
export type FAQGeneratorInput = z.infer<typeof FAQGeneratorInputSchema>;

const FAQGeneratorOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer to the question.'),
});
export type FAQGeneratorOutput = z.infer<typeof FAQGeneratorOutputSchema>;

export async function faqGenerator(input: FAQGeneratorInput): Promise<FAQGeneratorOutput> {
  return faqGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'faqGeneratorPrompt',
  input: {schema: FAQGeneratorInputSchema},
  output: {schema: FAQGeneratorOutputSchema},
  prompt: `Você é um assistente virtual especializado em fornecer informações sobre procedimentos odontológicos, saúde bucal e políticas da clínica.

  Por favor, responda à seguinte pergunta do paciente da forma mais completa e informativa possível, usando uma linguagem clara e acessível:

  Pergunta: {{{question}}}

  Resposta: `,
});

const faqGeneratorFlow = ai.defineFlow(
  {
    name: 'faqGeneratorFlow',
    inputSchema: FAQGeneratorInputSchema,
    outputSchema: FAQGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
