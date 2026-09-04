"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Field,
  Fieldset,
  FileField,
  SelectInput,
  TextArea,
  TextInput,
} from "@/components/forms/field";
import {
  applicationSchema,
  intakeOptions,
  type ApplicationValues,
} from "@/lib/schemas";
import { site } from "@/lib/site";

export function ApplicationForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [serverError, setServerError] = useState<string | null>(null);
  const [files, setFiles] = useState<Record<string, File | null>>({});

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
    mode: "onBlur",
    reValidateMode: "onBlur",
  });

  const onSubmit = async (values: ApplicationValues) => {
    setStatus("submitting");
    setServerError(null);

    const body = new FormData();
    body.append("kind", "application");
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
      setServerError(error instanceof Error ? error.message : "Something went wrong.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-lg border border-border bg-card p-8 text-center lg:p-12">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent text-primary">
          <CheckCircle2 className="size-6" aria-hidden />
        </span>
        <h2 className="mt-6 font-display text-[1.875rem] leading-tight">
          Application received.
        </h2>
        <p className="mx-auto mt-4 max-w-[54ch] text-[16px] leading-[1.65] text-muted-foreground">
          Our admissions team will check your documents and contact you on WhatsApp
          about anything still outstanding before submission to the university.
        </p>
      </div>
    );
  }

  const busy = status === "submitting";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-12">
      <Fieldset
        legend="Legal identity"
        description="Exactly as printed on your passport and academic documents — mismatches cause delays at the university and at the visa stage."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full legal name" htmlFor="legalName" required error={errors.legalName?.message}>
            <TextInput id="legalName" autoComplete="name" invalid={!!errors.legalName} {...register("legalName")} />
          </Field>
          <Field label="Father's / guardian's name" htmlFor="guardianName" required error={errors.guardianName?.message}>
            <TextInput id="guardianName" invalid={!!errors.guardianName} {...register("guardianName")} />
          </Field>
          <Field label="Date of birth" htmlFor="dateOfBirth" required error={errors.dateOfBirth?.message}>
            <TextInput id="dateOfBirth" type="date" invalid={!!errors.dateOfBirth} {...register("dateOfBirth")} />
          </Field>
          <Field label="Nationality" htmlFor="nationality" required error={errors.nationality?.message}>
            <TextInput id="nationality" defaultValue="Pakistani" invalid={!!errors.nationality} {...register("nationality")} />
          </Field>
        </div>
      </Fieldset>

      <Fieldset legend="Passport" description="Required before an application can be submitted.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Passport number" htmlFor="passportNumber" required error={errors.passportNumber?.message}>
            <TextInput id="passportNumber" data-numeric invalid={!!errors.passportNumber} {...register("passportNumber")} />
          </Field>
          <Field label="Expiry date" htmlFor="passportExpiry" required error={errors.passportExpiry?.message}>
            <TextInput id="passportExpiry" type="date" invalid={!!errors.passportExpiry} {...register("passportExpiry")} />
          </Field>
        </div>
      </Fieldset>

      <Fieldset legend="Contact details">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="WhatsApp number" htmlFor="whatsapp" required error={errors.whatsapp?.message}>
            <TextInput id="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="+92 300 1234567" invalid={!!errors.whatsapp} {...register("whatsapp")} />
          </Field>
          <Field label="Email" htmlFor="email" required error={errors.email?.message}>
            <TextInput id="email" type="email" inputMode="email" autoComplete="email" invalid={!!errors.email} {...register("email")} />
          </Field>
          <Field label="City" htmlFor="city" required error={errors.city?.message}>
            <TextInput id="city" autoComplete="address-level2" invalid={!!errors.city} {...register("city")} />
          </Field>
          <Field label="Full postal address" htmlFor="address" required error={errors.address?.message} className="sm:col-span-2">
            <TextArea id="address" rows={3} autoComplete="street-address" invalid={!!errors.address} {...register("address")} />
          </Field>
        </div>
      </Fieldset>

      <Fieldset legend="Academic history">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Matric / O-Level board or system" htmlFor="matricBoard" required error={errors.matricBoard?.message}>
            <TextInput id="matricBoard" placeholder="e.g. BISE Lahore" invalid={!!errors.matricBoard} {...register("matricBoard")} />
          </Field>
          <Field label="Matric / O-Level percentage" htmlFor="matricPercentage" required error={errors.matricPercentage?.message}>
            <TextInput id="matricPercentage" inputMode="decimal" data-numeric invalid={!!errors.matricPercentage} {...register("matricPercentage")} />
          </Field>
          <Field label="FSc / A-Level board or system" htmlFor="fscBoard" required error={errors.fscBoard?.message}>
            <TextInput id="fscBoard" placeholder="e.g. BISE Lahore" invalid={!!errors.fscBoard} {...register("fscBoard")} />
          </Field>
          <Field label="FSc / A-Level percentage" htmlFor="fscPercentage" required error={errors.fscPercentage?.message}>
            <TextInput id="fscPercentage" inputMode="decimal" data-numeric invalid={!!errors.fscPercentage} {...register("fscPercentage")} />
          </Field>
          <Field label="Year of completion" htmlFor="completionYear" required error={errors.completionYear?.message}>
            <TextInput id="completionYear" inputMode="numeric" placeholder="2025" data-numeric invalid={!!errors.completionYear} {...register("completionYear")} />
          </Field>
          <Field label="MDCAT score" htmlFor="mdcatScore" error={errors.mdcatScore?.message} hint="If applicable">
            <TextInput id="mdcatScore" inputMode="numeric" data-numeric invalid={!!errors.mdcatScore} {...register("mdcatScore")} />
          </Field>
        </div>
      </Fieldset>

      <Fieldset
        legend="Emergency contact"
        description="Someone in Pakistan we and the university can reach if needed."
      >
        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Name" htmlFor="emergencyName" required error={errors.emergencyName?.message}>
            <TextInput id="emergencyName" invalid={!!errors.emergencyName} {...register("emergencyName")} />
          </Field>
          <Field label="Relationship" htmlFor="emergencyRelation" required error={errors.emergencyRelation?.message}>
            <TextInput id="emergencyRelation" placeholder="e.g. Father" invalid={!!errors.emergencyRelation} {...register("emergencyRelation")} />
          </Field>
          <Field label="Phone" htmlFor="emergencyPhone" required error={errors.emergencyPhone?.message}>
            <TextInput id="emergencyPhone" type="tel" inputMode="tel" invalid={!!errors.emergencyPhone} {...register("emergencyPhone")} />
          </Field>
        </div>
      </Fieldset>

      <Fieldset legend="Application details">
        <Field label="Intake applying for" htmlFor="intake" required error={errors.intake?.message}>
          <SelectInput id="intake" defaultValue="" invalid={!!errors.intake} {...register("intake")}>
            <option value="" disabled>
              Select an intake
            </option>
            {intakeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </SelectInput>
        </Field>
        <Field label="Notes for the admissions team" htmlFor="notes" error={errors.notes?.message}>
          <TextArea id="notes" rows={4} invalid={!!errors.notes} {...register("notes")} />
        </Field>
      </Fieldset>

      <Fieldset
        legend="Documents"
        description="Clear scans or photographs. We check each one before anything is submitted to the university."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FileField id="passportScan" label="Passport (bio page)" onChange={(f) => setFiles((p) => ({ ...p, passportScan: f }))} />
          <FileField id="fscCertificate" label="FSc / A-Level certificate" onChange={(f) => setFiles((p) => ({ ...p, fscCertificate: f }))} />
          <FileField id="matricCertificate" label="Matric / O-Level certificate" onChange={(f) => setFiles((p) => ({ ...p, matricCertificate: f }))} />
          <FileField id="mdcatResult" label="MDCAT result" hint="If applicable" onChange={(f) => setFiles((p) => ({ ...p, mdcatResult: f }))} />
          <FileField id="photograph" label="Passport-size photograph" accept=".jpg,.jpeg,.png" onChange={(f) => setFiles((p) => ({ ...p, photograph: f }))} />
        </div>
      </Fieldset>

      <div className="space-y-6 border-t border-border pt-8">
        <div className="flex gap-3">
          <input
            id="declaration"
            type="checkbox"
            className="mt-1 size-4 shrink-0 rounded-[3px] border-input accent-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            {...register("declaration")}
          />
          <label htmlFor="declaration" className="text-sm leading-[1.6] text-muted-foreground">
            I declare that the information and documents provided are true and accurate,
            and I authorise {site.name} to submit this application on my behalf to{" "}
            {site.university.name}.
            {errors.declaration ? (
              <span className="mt-1 block text-[13px] font-medium text-destructive">
                {errors.declaration.message}
              </span>
            ) : null}
          </label>
        </div>

        {serverError ? (
          <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            {serverError}
          </p>
        ) : null}

        <Button type="submit" variant="cta" size="xl" disabled={busy}>
          {busy ? (
            <>
              <Loader2 className="animate-spin" aria-hidden />
              Submitting…
            </>
          ) : (
            <>
              Submit application
              <ArrowRight data-arrow="right" aria-hidden />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
