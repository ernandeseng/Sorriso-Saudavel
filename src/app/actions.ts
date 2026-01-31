'use server';

import { faqGenerator } from '@/ai/flows/faq-generator';
import { z } from 'zod';

const FaqSchema = z.object({
  question: z.string().min(10, { message: 'A pergunta deve ter pelo menos 10 caracteres.' }),
});

export interface FaqState {
  message?: string | null;
  answer?: string | null;
  question?: string | null;
  errors?: {
    question?: string[];
  };
}

export async function askQuestion(
  prevState: FaqState,
  formData: FormData,
): Promise<FaqState> {
  const validatedFields = FaqSchema.safeParse({
    question: formData.get('question'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'A pergunta não é válida.',
    };
  }

  const { question } = validatedFields.data;

  try {
    const result = await faqGenerator({ question });
    if (result.answer) {
      return { question, answer: result.answer, message: 'Resposta gerada com sucesso.' };
    }
    return { question, message: 'Não foi possível gerar uma resposta.' };
  } catch (error) {
    console.error(error);
    return { 
      question,
      message: 'Ocorreu um erro ao processar sua pergunta. Tente novamente mais tarde.' 
    };
  }
}
