"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Slider } from "../ui/slider";
import { Checkbox } from "../ui/checkbox";
import {
  stepTwoSchema,
  type StepTwoData,
} from "../../schemas/assistant.schema";

type StepTwoFormProps = {
  defaultValues?: Partial<StepTwoData>;
  onSubmit: (data: StepTwoData) => void;
  onBack: () => void;
  isEditing?: boolean;
};

export function StepTwoForm({
  defaultValues,
  onSubmit,
  onBack,
  isEditing,
}: StepTwoFormProps) {
  const {
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<StepTwoData>({
    resolver: zodResolver(stepTwoSchema),
    defaultValues: {
      responseLength: defaultValues?.responseLength || {
        short: 33,
        medium: 34,
        long: 33,
      },
      audioEnabled: defaultValues?.audioEnabled || false,
    },
  });

  const responseLength = watch("responseLength");
  const audioEnabled = watch("audioEnabled");

  const total =
    responseLength.short + responseLength.medium + responseLength.long;
  const isValidTotal = total === 100;

  const handleSliderChange = (
    key: "short" | "medium" | "long",
    value: number[]
  ) => {
    setValue(`responseLength.${key}`, value[0], { shouldValidate: true });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Label>Longitud de respuestas *</Label>
          <span
            className={`text-sm font-medium ${
              isValidTotal ? "text-green-600" : "text-red-500"
            }`}
          >
            Total: {total}%
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Cortas</span>
            <span className="font-medium">{responseLength.short}%</span>
          </div>
          <Slider
            value={[responseLength.short]}
            onValueChange={(value) => handleSliderChange("short", value)}
            max={100}
            step={5}
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Medias</span>
            <span className="font-medium">{responseLength.medium}%</span>
          </div>
          <Slider
            value={[responseLength.medium]}
            onValueChange={(value) => handleSliderChange("medium", value)}
            max={100}
            step={5}
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Largas</span>
            <span className="font-medium">{responseLength.long}%</span>
          </div>
          <Slider
            value={[responseLength.long]}
            onValueChange={(value) => handleSliderChange("long", value)}
            max={100}
            step={5}
          />
        </div>

        {errors.responseLength && (
          <p className="text-sm text-red-500">
            {errors.responseLength.message}
          </p>
        )}
      </div>

      <div className="flex items-center space-x-3">
        <Checkbox
          id="audioEnabled"
          checked={audioEnabled}
          onCheckedChange={(checked) =>
            setValue("audioEnabled", checked === true)
          }
        />
        <Label htmlFor="audioEnabled" className="cursor-pointer">
          Habilitar respuestas de audio
        </Label>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onBack}>
          Atrás
        </Button>
        <Button type="submit" disabled={!isValidTotal}>
          {isEditing ? "Guardar cambios" : "Crear asistente"}
        </Button>
      </div>
    </form>
  );
}
