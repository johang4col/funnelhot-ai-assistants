export type Language = "Español" | "Inglés" | "Portugués";

export type Tone = "Formal" | "Casual" | "Profesional" | "Amigable";

export type ResponseLength = {
  short: number;
  medium: number;
  long: number;
};

export type Assistant = {
  id: string;
  name: string;
  language: Language;
  tone: Tone;
  responseLength: ResponseLength;
  audioEnabled: boolean;
  training?: string;
  createdAt: string;
  updatedAt: string;
};

export type CreateAssistantInput = Omit<
  Assistant,
  "id" | "createdAt" | "updatedAt"
>;

export type UpdateAssistantInput = Partial<CreateAssistantInput>;
