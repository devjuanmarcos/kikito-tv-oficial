"use client";

import React, { useState } from "react";

import { Button } from "@/components/ui/cn/button";
import { Checkbox } from "@/components/ui/cn/checkbox/Checkbox";
import { Input } from "@/components/ui/cn/input/Input";
import { Progress } from "@/components/ui/cn/progress/Progress";
import { RadioGroup } from "@/components/ui/cn/radio/Radio";
import { Rating } from "@/components/ui/cn/rating/Rating";
import { Textarea } from "@/components/ui/cn/textarea/Textarea";
import { cn } from "@/lib/utils";

import type { SurveyFormProps, SurveyQuestion } from "./survey-form.types";

// Achado real: `required` só desenhava o asterisco no label — nenhum tipo de
// pergunta além de text/textarea (via atributo HTML nativo) de fato bloqueava
// o submit se ficasse sem resposta. "Obrigatório" mentia pra radio/checkbox/
// scale/rating. Define o que conta como "respondida" por tipo e valida no submit.
function isAnswered(q: SurveyQuestion, value: unknown): boolean {
  switch (q.type) {
    case "text":
    case "textarea":
    case "radio":
      return typeof value === "string" && value.trim().length > 0;
    case "checkbox":
      return Array.isArray(value) && value.length > 0;
    case "scale":
    case "rating":
      return typeof value === "number" && value > 0;
    default:
      return value !== undefined;
  }
}

/**
 * QuestionField — corpo de UMA pergunta (label + controle do tipo certo + erro).
 * Extraído pra função própria (2026-09-03, gap real do `Questionnaire` do
 * shadcn/ui) pra ser reaproveitado tanto pelo layout "all" (todas as perguntas
 * na mesma página, comportamento original) quanto "single" (1 pergunta por
 * vez, com progresso e navegação — o que o `Questionnaire` de origem faz).
 * Decisão novo-vs-variant: extrair pra variant de SurveyForm em vez de criar
 * um componente `Questionnaire` novo, porque o `layout="single"` reaproveita
 * 100% da definição de pergunta (`SurveyQuestion`) e de cada renderer por
 * tipo já existente aqui — a única diferença real é QUANTAS perguntas
 * aparecem na tela e como se navega entre elas, não o que uma pergunta É.
 */
function QuestionField({
  q,
  value,
  error,
  onChange,
}: {
  q: SurveyQuestion;
  value: unknown;
  error?: boolean;
  onChange: (val: unknown) => void;
}) {
  return (
    <div className="flex flex-col gap-(--spacing-sm)">
      <label className="text-body-callout font-semibold text-foreground">
        {q.label}
        {q.required && <span className="text-danger ml-(--spacing-3xs)">*</span>}
      </label>

      {q.type === "text" && (
        // required nativo do HTML removido: colidia com a validação customizada
        // abaixo (o browser bloqueia o submit ANTES do onSubmit disparar, então
        // a pergunta nunca chegava a aparecer como "erro" no fluxo unificado —
        // achado real, só apareceu ao testar o caminho de required de verdade)
        <Input
          fullWidth
          placeholder={q.placeholder}
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
        />
      )}

      {q.type === "textarea" && (
        <Textarea
          className="w-full"
          resize="vertical"
          placeholder={q.placeholder}
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
        />
      )}

      {q.type === "radio" && (
        <RadioGroup
          name={q.id}
          options={(q.options ?? []).map((opt) => ({ value: opt, label: opt }))}
          value={typeof value === "string" ? value : undefined}
          onChange={onChange}
        />
      )}

      {q.type === "checkbox" && (
        <div className="flex flex-col gap-(--spacing-sm)">
          {(q.options ?? []).map((opt) => {
            const checked = ((value as string[]) ?? []).includes(opt);
            return (
              <Checkbox
                key={opt}
                label={opt}
                checked={checked}
                onChange={() => {
                  const cur = (value as string[]) ?? [];
                  onChange(checked ? cur.filter((x) => x !== opt) : [...cur, opt]);
                }}
              />
            );
          })}
        </div>
      )}

      {q.type === "scale" && (
        // role="radiogroup"/"radio" + aria-checked: eram <button> soltos sem
        // nenhuma semântica de "escolha única" pro leitor de tela — cada botão
        // já era focável/clicável nativamente (teclado sempre funcionou aqui,
        // só faltava o estado ser anunciado)
        <div role="radiogroup" aria-label={q.label} className="flex gap-(--spacing-xs) flex-wrap">
          {Array.from({ length: (q.max ?? 10) - (q.min ?? 1) + 1 }, (_, i) => (q.min ?? 1) + i).map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={value === n}
              className={cn(
                "w-10 h-10 border border-rule rounded-(--radius-sm) bg-raised text-foreground text-body-callout cursor-pointer transition-all duration-[120ms] hover:border-patina",
                value === n && "bg-patina border-patina text-patina-fg"
              )}
              onClick={() => onChange(n)}
            >
              {n}
            </button>
          ))}
        </div>
      )}

      {q.type === "rating" && (
        // Estrelas customizadas (<button> soltos sem aria-label, "★"/"☆" cru pro
        // leitor de tela) reinventavam o Rating CN, que já resolve isso — trocado
        <Rating value={(value as number) ?? 0} onChange={onChange} max={q.max ?? 5} />
      )}

      {q.required && error && <p className="text-body-caption text-danger">This question is required.</p>}
    </div>
  );
}

export function SurveyForm({
  title,
  description,
  questions,
  onSubmit,
  submitLabel = "Enviar respostas",
  layout = "all",
  allowSkip = false,
  className,
  style,
}: SurveyFormProps) {
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  // só usado em layout="single" -- índice da pergunta ativa
  const [step, setStep] = useState(0);

  const set = (id: string, val: unknown) => setAnswers((a) => ({ ...a, [id]: val }));

  function validate(qs: SurveyQuestion[]): Record<string, boolean> {
    const nextErrors: Record<string, boolean> = {};
    for (const q of qs) {
      if (q.required && !isAnswered(q, answers[q.id])) nextErrors[q.id] = true;
    }
    return nextErrors;
  }

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const nextErrors = validate(questions);
    setErrors((prev) => ({ ...prev, ...nextErrors }));
    if (Object.keys(nextErrors).length > 0) return;
    onSubmit?.(answers);
  };

  if (layout === "single") {
    const total = questions.length;
    const current = questions[Math.min(step, total - 1)];
    const isLast = step === total - 1;

    function goNext() {
      const qErrors = validate([current]);
      setErrors((prev) => ({ ...prev, [current.id]: !!qErrors[current.id] }));
      if (qErrors[current.id]) return;
      if (isLast) {
        handleSubmit();
        return;
      }
      setStep((s) => Math.min(total - 1, s + 1));
    }

    return (
      <div
        className={cn(
          "bg-raised border border-rule rounded-(--radius-lg) p-8 flex flex-col gap-(--spacing-xl)",
          className
        )}
        style={style}
      >
        {(title || description) && (
          <div>
            {title && <div className="text-heading-05 font-bold text-foreground mb-(--spacing-xs)">{title}</div>}
            {description && <div className="text-body-callout text-muted leading-normal">{description}</div>}
          </div>
        )}

        <div className="flex flex-col gap-(--spacing-sm)">
          <span className="text-body-caption text-muted">
            Pergunta {step + 1} de {total}
          </span>
          <Progress value={step + 1} max={total} size="sm" intent="primary" />
        </div>

        <QuestionField
          q={current}
          value={answers[current.id]}
          error={errors[current.id]}
          onChange={(v) => set(current.id, v)}
        />

        <div className="flex items-center justify-between gap-(--spacing-sm)">
          <Button
            type="button"
            variant="outline"
            intent="neutral"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
          >
            Anterior
          </Button>
          <div className="flex items-center gap-(--spacing-sm)">
            {allowSkip && !current.required && !isLast && (
              <Button
                type="button"
                variant="ghost"
                intent="neutral"
                onClick={() => setStep((s) => Math.min(total - 1, s + 1))}
              >
                Pular
              </Button>
            )}
            <Button type="button" intent="primary" variant="solid" onClick={goNext}>
              {isLast ? submitLabel : "Próxima"}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      className={cn("bg-raised border border-rule rounded-(--radius-lg) p-8", className)}
      style={style}
      onSubmit={handleSubmit}
    >
      {/* mb-7/mt-7 (1.75rem): sem match exato na escala de spacing */}
      {(title || description) && (
        <div className="mb-7">
          {title && <div className="text-heading-05 font-bold text-foreground mb-(--spacing-xs)">{title}</div>}
          {description && <div className="text-body-callout text-muted leading-normal">{description}</div>}
        </div>
      )}

      <div className="flex flex-col gap-(--spacing-xl)">
        {questions.map((q) => (
          <QuestionField key={q.id} q={q} value={answers[q.id]} error={errors[q.id]} onChange={(v) => set(q.id, v)} />
        ))}
      </div>

      <div className="mt-7">
        <Button type="submit" intent="primary" variant="solid">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
