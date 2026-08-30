import { z } from "zod";

/**
 * Two deliberately different forms, matching the funnel:
 *
 *   Free Assessment  — for a student who is still exploring.
 *                      Short, low-commitment, no passport details.
 *   Application Form — for a student who has decided to proceed,
 *                      after counselling. Full legal details.
 */

const phone = z
  .string()
  .min(1, "WhatsApp number is required")
  .regex(
    /^[+()\d\s-]{7,20}$/,
    "Enter a valid phone number, including country code",
  );

const percentage = z
  .string()
  .min(1, "Required")
  .refine((v) => {
    const n = Number(v.replace("%", "").trim());
    return !Number.isNaN(n) && n >= 0 && n <= 100;
  }, "Enter a percentage between 0 and 100");

export const assessmentSchema = z.object({
  // Personal
  fullName: z.string().min(2, "Enter your full name").max(120),
  whatsapp: phone,
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  city: z.string().min(2, "Enter your city").max(80),

  // Academic
  matricPercentage: percentage,
  fscPercentage: percentage,
  mdcatScore: z.string().max(20).optional().or(z.literal("")),
  completionYear: z
    .string()
    .min(4, "Enter the year")
    .regex(/^(19|20)\d{2}$/, "Enter a 4-digit year")
    .refine(
      (v) => Number(v) <= new Date().getFullYear() + 1,
      "Year can't be in the future",
    ),

  // Application context
  hasPassport: z.enum(["yes", "no"], {
    message: "Select whether you have a passport",
  }),
  preferredIntake: z.string().min(1, "Select a preferred intake"),
  budget: z.string().min(1, "Select an approximate budget"),
  previousApplication: z.enum(["yes", "no"], {
    message: "Select an option",
  }),
  notes: z.string().max(1000).optional().or(z.literal("")),

  consent: z.literal(true, {
    message: "Please confirm before submitting",
  }),
});

export type AssessmentValues = z.infer<typeof assessmentSchema>;

export const applicationSchema = z.object({
  // Identity — full legal details, as they appear on documents
  legalName: z.string().min(2, "Enter your full legal name").max(120),
  guardianName: z.string().min(2, "Enter father's or guardian's name").max(120),
  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required")
    .refine((v) => {
      const d = new Date(v);
      if (Number.isNaN(d.getTime())) return false;
      const age = (Date.now() - d.getTime()) / (365.25 * 24 * 3600 * 1000);
      return age >= 15 && age <= 60;
    }, "Enter a valid date of birth"),
  nationality: z.string().min(2, "Enter your nationality").max(60),

  // Passport
  passportNumber: z.string().min(5, "Enter your passport number").max(20),
  passportExpiry: z.string().min(1, "Enter the expiry date"),

  // Contact
  whatsapp: phone,
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  address: z.string().min(10, "Enter your full postal address").max(300),
  city: z.string().min(2, "Enter your city").max(80),

  // Academic history
  matricBoard: z.string().min(2, "Enter the board or system").max(120),
  matricPercentage: percentage,
  fscBoard: z.string().min(2, "Enter the board or system").max(120),
  fscPercentage: percentage,
  completionYear: z
    .string()
    .regex(/^(19|20)\d{2}$/, "Enter a 4-digit year"),
  mdcatScore: z.string().max(20).optional().or(z.literal("")),

  // Emergency contact
  emergencyName: z.string().min(2, "Enter a contact name").max(120),
  emergencyRelation: z.string().min(2, "Enter the relationship").max(60),
  emergencyPhone: phone,

  // Application
  intake: z.string().min(1, "Select an intake"),
  notes: z.string().max(1000).optional().or(z.literal("")),

  declaration: z.literal(true, {
    message: "You must confirm the declaration to submit",
  }),
});

export type ApplicationValues = z.infer<typeof applicationSchema>;

export const intakeOptions = [
  "As soon as possible",
  "Next available intake",
  "Following intake",
  "Not sure yet",
] as const;

export const budgetOptions = [
  "Under PKR 2,000,000 total",
  "PKR 2,000,000 – 3,500,000 total",
  "PKR 3,500,000 – 5,000,000 total",
  "Above PKR 5,000,000 total",
  "Not sure — need guidance",
] as const;
