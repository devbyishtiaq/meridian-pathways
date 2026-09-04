"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { Button } from "@/components/ui/button";
import {
  Field,
  Fieldset,
  FileField,
  SelectInput,
  TextArea,
  TextInput,
  YesNo,
} from "@/components/forms/field";
import {
  assessmentSchema,
  budgetOptions,
  intakeOptions,
  type AssessmentValues,
} from "@/lib/schemas";
import { site } from "@/lib/site";

export function AssessmentForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [serverError, setServerError] = useState<string | null>(null);
  const [files, setFiles] = useState<Record<string, File | null>>({});

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<AssessmentValues>({
    resolver: zodResolver(assessmentSchema),
    // Validate on blur, never while the student is still typing.
    mode: "onBlur",
    reValidateMode: "onBlur",
  });

  // `useWatch` rather than `watch()`: the latter hands back a fresh function on
  // every render, which makes React Compiler bail out of memoising this whole
  // component. These two feed controlled radio groups, so they need to be
  // subscriptions, not one-off reads.
  const hasPassport = useWatch({ control, name: "hasPassport" });
  const previousApplication = useWatch({ control, name: "previousApplication" });

  const onSubmit = async (values: AssessmentValues) => {
    setStatus("submitting");
    setServerError(null);

    const body = new FormData();
    body.append("kind", "assessment");
    for (const [key, value] of Object.entries(values)) {
      body.append(key, String(value));
    }
    for (const [key, file] of Object.entries(files)) {
      if (file) body.append(key, file);
    }

    try {
      const response = await fetch("/api/leads", { method: "POST", body });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error ?? "Submission failed. Please try again.");
      }
      setStatus("success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setStatus("error");
      setServerError(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-lg border border-border bg-card p-8 text-center lg:p-12">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent text-primary">
          <CheckCircle2 className="size-6" aria-hidden />
        </span>
        <h2 className="mt-6 font-display text-[1.875rem] leading-tight">Thank you.</h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-[16px] leading-[1.65] text-muted-foreground">
          Our admissions team will review your profile and contact you regarding the
          next steps.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button render={<a href={site.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" />} variant="cta" size="cta">
            <WhatsAppIcon className="size-4" />
              Message us on WhatsApp
          </Button>
          <Button render={<Link href="/hebei-north-university" />} variant="outline" size="cta">
            Read about HBNU while you wait
          </Button>
        </div>
      </div>
    );
  }

  const busy = status === "submitting";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-12">
      <Fieldset
        legend="Personal details"
        description="So we know who you are and how to reach you."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" htmlFor="fullName" required error={errors.fullName?.message}>
            <TextInput
              id="fullName"
              autoComplete="name"
              placeholder="As it appears on your documents"
              invalid={!!errors.fullName}
              {...register("fullName")}
            />
          </Field>

          <Field
            label="WhatsApp number"
            htmlFor="whatsapp"
            required
            error={errors.whatsapp?.message}
            hint="Include country code, e.g. +92 300 1234567"
          >
            <TextInput
              id="whatsapp"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+92 300 1234567"
              invalid={!!errors.whatsapp}
              {...register("whatsapp")}
            />
          </Field>

          <Field label="Email" htmlFor="email" required error={errors.email?.message}>
            <TextInput
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              invalid={!!errors.email}
              {...register("email")}
            />
          </Field>

          <Field label="City" htmlFor="city" required error={errors.city?.message}>
            <TextInput
              id="city"
              autoComplete="address-level2"
              placeholder="Lahore"
              invalid={!!errors.city}
              {...register("city")}
            />
          </Field>
        </div>
      </Fieldset>

      <Fieldset
        legend="Academic record"
        description="Your results decide whether this pathway is realistic — this is the part we actually assess."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Matric / O-Level percentage"
            htmlFor="matricPercentage"
            required
            error={errors.matricPercentage?.message}
          >
            <TextInput
              id="matricPercentage"
              inputMode="decimal"
              placeholder="e.g. 82"
              data-numeric
              invalid={!!errors.matricPercentage}
              {...register("matricPercentage")}
            />
          </Field>

          <Field
            label="FSc / A-Level percentage"
            htmlFor="fscPercentage"
            required
            error={errors.fscPercentage?.message}
          >
            <TextInput
              id="fscPercentage"
              inputMode="decimal"
              placeholder="e.g. 76"
              data-numeric
              invalid={!!errors.fscPercentage}
              {...register("fscPercentage")}
            />
          </Field>

          <Field
            label="MDCAT score"
            htmlFor="mdcatScore"
            error={errors.mdcatScore?.message}
            hint="Leave blank if you haven't taken it"
          >
            <TextInput
              id="mdcatScore"
              inputMode="numeric"
              placeholder="e.g. 165"
              data-numeric
              invalid={!!errors.mdcatScore}
              {...register("mdcatScore")}
            />
          </Field>

          <Field
            label="Year of completion"
            htmlFor="completionYear"
            required
            error={errors.completionYear?.message}
          >
            <TextInput
              id="completionYear"
              inputMode="numeric"
              placeholder="2025"
              data-numeric
              invalid={!!errors.completionYear}
              {...register("completionYear")}
            />
          </Field>
        </div>
      </Fieldset>

      <Fieldset
        legend="Your plans"
        description="Helps us give you advice that fits your situation rather than generic answers."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Do you have a passport?"
            htmlFor="hasPassport"
            asGroup
            required
            error={errors.hasPassport?.message}
          >
            <YesNo
              name="hasPassport"
              labelledBy="hasPassport-label"
              describedBy={errors.hasPassport ? "hasPassport-error" : undefined}
              value={hasPassport}
              onChange={(value) =>
                setValue("hasPassport", value as "yes" | "no", {
                  shouldValidate: true,
                })
              }
              invalid={!!errors.hasPassport}
            />
          </Field>

          <Field
            label="Applied abroad before?"
            htmlFor="previousApplication"
            asGroup
            required
            error={errors.previousApplication?.message}
          >
            <YesNo
              name="previousApplication"
              labelledBy="previousApplication-label"
              describedBy={
                errors.previousApplication ? "previousApplication-error" : undefined
              }
              value={previousApplication}
              onChange={(value) =>
                setValue("previousApplication", value as "yes" | "no", {
                  shouldValidate: true,
                })
              }
              invalid={!!errors.previousApplication}
            />
          </Field>

          <Field
            label="Preferred intake"
            htmlFor="preferredIntake"
            required
            error={errors.preferredIntake?.message}
          >
            <SelectInput
              id="preferredIntake"
              defaultValue=""
              invalid={!!errors.preferredIntake}
              {...register("preferredIntake")}
            >
              <option value="" disabled>
                Select an option
              </option>
              {intakeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </SelectInput>
          </Field>

          <Field
            label="Approximate budget"
            htmlFor="budget"
            required
            error={errors.budget?.message}
            hint="A range is fine — it helps us be realistic with you"
          >
            <SelectInput
              id="budget"
              defaultValue=""
              invalid={!!errors.budget}
              {...register("budget")}
            >
              <option value="" disabled>
                Select a range
              </option>
              {budgetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </SelectInput>
          </Field>
        </div>

        <Field
          label="Anything else we should know?"
          htmlFor="notes"
          error={errors.notes?.message}
        >
          <TextArea
            id="notes"
            rows={4}
            placeholder="Questions, concerns, or anything about your situation that matters."
            invalid={!!errors.notes}
            {...register("notes")}
          />
        </Field>
      </Fieldset>

      <Fieldset
        legend="Documents"
        description="Optional at this stage. Attaching results now means we can assess your profile properly instead of estimating."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FileField
            id="fscCertificate"
            label="FSc certificate / result"
            hint="PDF or image, up to 5 MB"
            onChange={(file) => setFiles((prev) => ({ ...prev, fscCertificate: file }))}
          />
          <FileField
            id="mdcatResult"
            label="MDCAT result"
            hint="If you have taken it"
            onChange={(file) => setFiles((prev) => ({ ...prev, mdcatResult: file }))}
          />
          <FileField
            id="passportCopy"
            label="Passport"
            hint="Not needed yet — only if you already have one"
            onChange={(file) => setFiles((prev) => ({ ...prev, passportCopy: file }))}
          />
        </div>
      </Fieldset>

      <div className="space-y-6 border-t border-border pt-8">
        <div className="flex gap-3">
          <input
            id="consent"
            type="checkbox"
            className="mt-1 size-4 shrink-0 rounded-[3px] border-input accent-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            {...register("consent")}
          />
          <label htmlFor="consent" className="text-sm leading-[1.6] text-muted-foreground">
            I confirm the details above are accurate and I&rsquo;d like {site.name} to
            contact me about MBBS admissions.
            {errors.consent ? (
              <span className="mt-1 block text-[13px] font-medium text-destructive">
                {errors.consent.message}
              </span>
            ) : null}
          </label>
        </div>

        {serverError ? (
          <p
            role="alert"
            className="rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          >
            {serverError}
          </p>
        ) : null}

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Button type="submit" variant="cta" size="xl" disabled={busy}>
            {busy ? (
              <>
                <Loader2 className="animate-spin" aria-hidden />
                Submitting…
              </>
            ) : (
              <>
                Submit my free assessment
                <ArrowRight data-arrow="right" aria-hidden />
              </>
            )}
          </Button>
          <p className="text-[13px] leading-[1.5] text-muted-foreground">
            Free, no obligation. We reply on WhatsApp.
          </p>
        </div>
      </div>
    </form>
  );
}
