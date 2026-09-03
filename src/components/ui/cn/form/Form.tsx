"use client";
/**
 * Form — wrapper de contexto pra react-hook-form (`<Form>`/`<FormField>`/
 * `<FormItem>`/`<FormLabel>`/`<FormControl>`/`<FormDescription>`/
 * `<FormMessage>`), equivalente ao `Form` do shadcn/ui (gap real achado na
 * varredura de 2026-09-03).
 *
 * Adaptado de `src/components/ui/form.tsx` (dashboard, mesmo componente que
 * shadcn distribui — react-hook-form + @radix-ui/react-slot). Mesma lógica
 * exata (Controller/FormProvider/context de erro do react-hook-form não tem
 * cor/token nenhum pra adaptar) — só o CASCA visual mudou:
 *
 * - `text-destructive dark:text-red-500` (FormLabel/FormMessage) -> `text-danger`
 *   (1 token já cobre os 2 temas, não precisa de `dark:` condicional).
 * - `text-muted-foreground` (FormDescription) -> `text-faint` (label de apoio
 *   secundário — exatamente o caso de uso documentado pro token no CLAUDE.md).
 * - `gap-2` (FormItem) -> `gap-(--spacing-sm)` (spacing estrutural genérico,
 *   bate exato no step 2 da escala).
 * - `body-callout-medium`/`text-body-callout`: já são tokens de tipografia
 *   compartilhados entre os 2 sistemas (ver CLAUDE.md), mantidos como estão.
 *
 * `FormLabel` NÃO reaproveita o `<Label>` CN composto (`cn/label/Label.tsx`)
 * de propósito: aquele componente já embute seu próprio wrapper `<div>` +
 * `hint` + `gap-3xs` pensado pra uso standalone — encaixar ele aqui duplicaria
 * o espaçamento vertical que o `FormItem` já controla. Renderiza um
 * `<label>` fino com o MESMO tratamento de cor/peso de fonte do `<Label>`
 * (`font-medium text-foreground`, `text-danger` quando há erro).
 *
 * `FormControl` usa `@radix-ui/react-slot` (`asChild`-style) pra injetar
 * `id`/`aria-describedby`/`aria-invalid` no filho real (Input/Select/etc CN)
 * sem precisar de um wrapper DOM extra — 1º consumidor de Slot dentro de
 * `cn/`, já era dependência do projeto (usado pelo Form do dashboard).
 *
 * Decisão novo-vs-variant vs. `cn/form-field` (já existente): `FormField`
 * (aquele) é wrapper puramente visual — label/hint/erro via PROPS manuais,
 * pra formulário sem biblioteca de estado nenhuma. Este `Form` é a camada de
 * integração com react-hook-form: erro vem de `formState` via `Controller`,
 * `aria-describedby`/`aria-invalid` são calculados automaticamente, e existe
 * contexto (`useFormField`) pra qualquer filho consultar. Ferramentas
 * diferentes pro mesmo objetivo visual — não dá pra virar prop de um no
 * outro sem forçar um dos dois a importar uma dependência que não devia ter.
 */
import { Slot } from "@radix-ui/react-slot";
import * as React from "react";
import type { ControllerProps, FieldPath, FieldValues } from "react-hook-form";
import { Controller, FormProvider, useFormContext } from "react-hook-form";

import { cn } from "@/lib/utils";

import type { FormDescriptionProps, FormItemProps, FormLabelProps, FormMessageProps } from "./form.types";

const Form = FormProvider;

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
};

const FormFieldContext = React.createContext<FormFieldContextValue>({} as FormFieldContextValue);

function FormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({ ...props }: ControllerProps<TFieldValues, TName>) {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
}

type FormItemContextValue = { id: string };
const FormItemContext = React.createContext<FormItemContextValue>({} as FormItemContextValue);

function useFormField() {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext();
  const fieldState = getFieldState(fieldContext.name, formState);

  if (!fieldContext) {
    throw new Error("useFormField deve ser usado dentro de <FormField>");
  }

  const { id } = itemContext;
  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  };
}

function FormItem({ className, ...props }: FormItemProps) {
  const id = React.useId();
  return (
    <FormItemContext.Provider value={{ id }}>
      <div className={cn("flex flex-col gap-(--spacing-sm) text-start items-start", className)} {...props} />
    </FormItemContext.Provider>
  );
}

function FormLabel({ className, ...props }: FormLabelProps) {
  const { error, formItemId } = useFormField();
  return (
    <label
      htmlFor={formItemId}
      className={cn("text-start text-body-callout font-medium text-foreground", error && "text-danger", className)}
      {...props}
    />
  );
}

function FormControl({ ...props }: React.ComponentPropsWithoutRef<typeof Slot>) {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField();
  return (
    <Slot
      id={formItemId}
      aria-describedby={!error ? formDescriptionId : `${formDescriptionId} ${formMessageId}`}
      aria-invalid={!!error}
      {...props}
    />
  );
}

function FormDescription({ className, ...props }: FormDescriptionProps) {
  const { formDescriptionId, error } = useFormField();
  if (error) return null;
  return <p id={formDescriptionId} className={cn("body-callout-medium text-faint", className)} {...props} />;
}

function FormMessage({ className, children, ...props }: FormMessageProps) {
  const { error, formMessageId } = useFormField();
  const body = error ? String(error?.message) : children;
  if (!body) return null;
  return (
    <p id={formMessageId} className={cn("text-body-callout text-danger", className)} {...props}>
      {body}
    </p>
  );
}

export { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage, useFormField };
