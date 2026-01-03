"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  stepOneSchema,
  type StepOneData,
} from "../../schemas/assistant.schema";

type StepOneFormProps = {
  defaultValues?: Partial<StepOneData>;
  onNext: (data: StepOneData) => void;
  onCancel: () => void;
};

export function StepOneForm({
  defaultValues,
  onNext,
  onCancel,
}: StepOneFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<StepOneData>({
    resolver: zodResolver(stepOneSchema),
    defaultValues: {
      name: defaultValues?.name || "",
      language: defaultValues?.language,
      tone: defaultValues?.tone,
    },
  });

  const language = watch("language");
  const tone = watch("tone");

  const onSubmit = (data: StepOneData) => {
    onNext(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Nombre del asistente */}
      <div className="space-y-2">
        <Label htmlFor="name">Nombre del asistente *</Label>
        <Input
          id="name"
          placeholder="Ej: Asistente de Ventas"
          {...register("name")}
        />
        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      {/* Idioma */}
      <div className="space-y-2">
        <Label>Idioma *</Label>
        <Select
          value={language}
          onValueChange={(value) =>
            setValue("language", value as StepOneData["language"])
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Selecciona un idioma" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Español">Español</SelectItem>
            <SelectItem value="Inglés">Inglés</SelectItem>
            <SelectItem value="Portugués">Portugués</SelectItem>
          </SelectContent>
        </Select>
        {errors.language && (
          <p className="text-sm text-red-500">{errors.language.message}</p>
        )}
      </div>

      {/* Tono */}
      <div className="space-y-2">
        <Label>Tono *</Label>
        <Select
          value={tone}
          onValueChange={(value) =>
            setValue("tone", value as StepOneData["tone"])
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Selecciona un tono" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Formal">Formal</SelectItem>
            <SelectItem value="Casual">Casual</SelectItem>
            <SelectItem value="Profesional">Profesional</SelectItem>
            <SelectItem value="Amigable">Amigable</SelectItem>
          </SelectContent>
        </Select>
        {errors.tone && (
          <p className="text-sm text-red-500">{errors.tone.message}</p>
        )}
      </div>

      {/* Botones */}
      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">Siguiente</Button>
      </div>
    </form>
  );
}
