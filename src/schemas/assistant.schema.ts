import { z } from "zod";

export const stepOneSchema = z.object({
  name: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  language: z.enum(["Español", "Inglés", "Portugués"], {
    required_error: "Selecciona un idioma",
  }),
  tone: z.enum(["Formal", "Casual", "Profesional", "Amigable"], {
    required_error: "Selecciona un tono",
  }),
});

export const stepTwoSchema = z.object({
  responseLength: z
    .object({
      short: z.number().min(0).max(100),
      medium: z.number().min(0).max(100),
      long: z.number().min(0).max(100),
    })
    .refine((data) => data.short + data.medium + data.long === 100, {
      message: "Los porcentajes deben sumar 100%",
    }),
  audioEnabled: z.boolean().default(false),
});

export const assistantSchema = stepOneSchema.merge(stepTwoSchema);

export type StepOneData = z.infer<typeof stepOneSchema>;
export type StepTwoData = z.infer<typeof stepTwoSchema>;
export type AssistantFormData = z.infer<typeof assistantSchema>;
