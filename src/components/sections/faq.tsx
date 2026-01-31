"use client";

import React, { useRef, useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { Bot, User, CornerDownLeft, Loader2 } from "lucide-react";

import { askQuestion, type FaqState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const initialState: FaqState = {
  message: null,
  answer: null,
  errors: {},
};

const exampleQuestions = [
  "Quanto tempo dura um clareamento dental?",
  "Implantes dentários doem?",
  "Como funciona o tratamento de canal?",
  "Qual a política de cancelamento da clínica?",
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Perguntando...
        </>
      ) : (
        <>
          <CornerDownLeft className="mr-2 h-4 w-4" />
          Perguntar
        </>
      )}
    </Button>
  );
}

export default function FaqSection() {
  const [state, formAction] = useFormState(askQuestion, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (state.message) {
      formRef.current?.reset();
    }
  }, [state]);

  const handleExampleClick = (question: string) => {
    if (textareaRef.current) {
        textareaRef.current.value = question;
        textareaRef.current.focus();
    }
  }

  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="container max-w-4xl px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Perguntas Frequentes</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Tem alguma dúvida? Pergunte ao nosso assistente virtual.
          </p>
        </div>

        <Card className="shadow-lg">
          <CardContent className="p-6">
            <form ref={formRef} action={formAction} className="space-y-4">
              <Textarea
                ref={textareaRef}
                name="question"
                placeholder="Digite sua pergunta sobre procedimentos, saúde bucal ou políticas da clínica..."
                className="min-h-[100px] text-base"
                required
              />
              {state.errors?.question && (
                <p className="text-sm text-red-500">{state.errors.question[0]}</p>
              )}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="text-sm text-muted-foreground">
                    <span className="font-semibold">Exemplos:</span>
                    <div className="flex flex-wrap gap-x-2 gap-y-1">
                        {exampleQuestions.map((q) => (
                            <button key={q} type="button" onClick={() => handleExampleClick(q)} className="text-primary hover:underline text-left">{q}</button>
                        ))}
                    </div>
                </div>
                <SubmitButton />
              </div>
            </form>

            {state.answer && (
                <div className="mt-6 space-y-4">
                    <Alert>
                        <User className="h-4 w-4" />
                        <AlertTitle>Sua Pergunta</AlertTitle>
                        <AlertDescription>{state.question}</AlertDescription>
                    </Alert>
                    <Alert variant="default" className="bg-accent/50">
                        <Bot className="h-4 w-4 text-primary" />
                        <AlertTitle className="text-primary">Resposta do Assistente</AlertTitle>
                        <AlertDescription className="prose prose-sm max-w-none text-foreground">
                            {state.answer}
                        </AlertDescription>
                    </Alert>
                </div>
            )}
            
            {state.message && !state.answer && (
                 <p className="mt-4 text-sm text-red-500">{state.message}</p>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
