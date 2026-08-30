"use client";

import * as React from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Form field primitives.
 *
 * Deliberate choices, per the excellent-ui state rules:
 *  - Labels sit ABOVE inputs (fastest to scan, best on narrow screens).
 *  - Errors render inline BELOW the field, with an icon as well as colour —
 *    colour alone is not an accessible error signal.
 *  - Native <select> and <input type="radio"> so mobile gets system pickers.
 */

export function Fieldset({
  legend,
  description,
  children,
  className,
}: {
  legend: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <fieldset className={cn("space-y-6", className)}>
      <div className="space-y-1.5 border-b border-border pb-4">
        <legend className="font-display text-[1.5rem] leading-tight">{legend}</legend>
        {description ? (
          <p className="max-w-[62ch] text-sm leading-[1.6] text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {children}
    </fieldset>
  );
}

export function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  className,
  asGroup = false,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  /**
   * True when the field wraps a GROUP of controls (e.g. a radiogroup) rather
   * than a single input. A <label for> may only point at one control — using
   * one here would attach the group's question to whichever radio it named,
   * so the group is labelled with aria-labelledby instead.
   */
  asGroup?: boolean;
  children: React.ReactNode;
}) {
  const LabelTag = asGroup ? "span" : "label";
  const labelProps = asGroup
    ? { id: `${htmlFor}-label` }
    : { htmlFor };

  return (
    <div className={cn("space-y-1.5", className)}>
      <LabelTag
        {...labelProps}
        className="block text-[13px] font-medium text-foreground"
      >
        {label}
        {required ? (
          <span className="ml-0.5 text-destructive" aria-hidden>
            *
          </span>
        ) : (
          <span className="ml-1.5 text-[11px] font-normal text-muted-foreground">
            optional
          </span>
        )}
      </LabelTag>
      {children}
      {error ? (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="flex items-start gap-1.5 text-[13px] leading-[1.5] text-destructive"
        >
          <AlertCircle className="mt-px size-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      ) : hint ? (
        <p id={`${htmlFor}-hint`} className="text-[13px] leading-[1.5] text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

const controlBase =
  "w-full rounded-md border bg-background px-3 text-[15px] text-foreground transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:border-ring disabled:cursor-not-allowed disabled:opacity-60";

export const TextInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }
>(function TextInput({ className, invalid, ...props }, ref) {
  return (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(
        controlBase,
        "h-11",
        invalid ? "border-destructive focus-visible:ring-destructive/40" : "border-input",
        className,
      )}
      {...props}
    />
  );
});

export const SelectInput = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }
>(function SelectInput({ className, invalid, children, ...props }, ref) {
  return (
    <div className="relative">
      <select
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(
          controlBase,
          "h-11 appearance-none pr-9",
          invalid ? "border-destructive focus-visible:ring-destructive/40" : "border-input",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <svg
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden
      >
        <path
          d="m4 6 4 4 4-4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
});

export const TextArea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }
>(function TextArea({ className, invalid, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(
        controlBase,
        "min-h-24 resize-y py-2.5 leading-[1.6]",
        invalid ? "border-destructive focus-visible:ring-destructive/40" : "border-input",
        className,
      )}
      {...props}
    />
  );
});

/** Segmented yes/no control built on real radio inputs, so it stays accessible. */
export function YesNo({
  name,
  value,
  onChange,
  onBlur,
  invalid,
  labelledBy,
  describedBy,
  labels = { yes: "Yes", no: "No" },
}: {
  name: string;
  value?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  invalid?: boolean;
  labelledBy?: string;
  describedBy?: string;
  labels?: { yes: string; no: string };
}) {
  return (
    <div
      role="radiogroup"
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      aria-invalid={invalid || undefined}
      className={cn(
        "inline-flex rounded-md border p-1",
        invalid ? "border-destructive" : "border-input",
      )}
    >
      {(["yes", "no"] as const).map((option) => {
        const id = `${name}-${option}`;
        const checked = value === option;
        return (
          <div key={option} className="relative">
            <input
              type="radio"
              id={id}
              name={name}
              value={option}
              checked={checked}
              onChange={() => onChange(option)}
              onBlur={onBlur}
              className="peer sr-only"
            />
            <label
              htmlFor={id}
              className={cn(
                "block cursor-pointer rounded-[4px] px-5 py-1.5 text-sm font-medium transition-colors duration-150",
                "peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-1",
                checked
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {labels[option]}
            </label>
          </div>
        );
      })}
    </div>
  );
}

/** File input. Kept honest — it says plainly what happens to the document. */
export function FileField({
  id,
  label,
  hint,
  accept = ".pdf,.jpg,.jpeg,.png",
  required,
  onChange,
}: {
  id: string;
  label: string;
  hint?: string;
  accept?: string;
  required?: boolean;
  onChange?: (file: File | null) => void;
}) {
  const [fileName, setFileName] = React.useState<string | null>(null);

  return (
    /*
      `asGroup` so the field name renders as a <span>, not a second <label for>.
      The visible "Choose file" control keeps the <label for> (it is the click
      target), while the input takes its accessible NAME from the field label
      via aria-labelledby — otherwise every file input would announce itself as
      "Choose file" and the actual document name would be lost.
    */
    <Field label={label} htmlFor={id} hint={hint} required={required} asGroup>
      <div className="flex items-center gap-3">
        <label
          htmlFor={id}
          className="inline-flex h-10 cursor-pointer items-center rounded-md border border-input bg-background px-4 text-sm font-medium transition-colors duration-150 hover:bg-muted focus-within:ring-2 focus-within:ring-ring"
        >
          Choose file
          <input
            id={id}
            name={id}
            type="file"
            accept={accept}
            aria-labelledby={`${id}-label`}
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null;
              setFileName(file?.name ?? null);
              onChange?.(file);
            }}
          />
        </label>
        <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
          {fileName ?? "No file chosen"}
        </span>
      </div>
    </Field>
  );
}
