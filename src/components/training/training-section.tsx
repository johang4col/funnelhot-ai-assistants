"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { useAssistantActions } from "../../stores/assistants.store";
import type { Assistant } from "../../types/assistant.types";

type TrainingSectionProps = {
  assistant: Assistant;
};

export function TrainingSection({ assistant }: TrainingSectionProps) {
  const [training, setTraining] = useState(assistant.training || "");
  const [isSaving, setIsSaving] = useState(false);
  const { updateTraining } = useAssistantActions();

  const handleSave = async () => {
    setIsSaving(true);

    await new Promise((resolve) => setTimeout(resolve, 500));
    updateTraining(assistant.id, training);
    setIsSaving(false);
    toast.success("Entrenamiento guardado correctamente");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Entrenamiento del Asistente</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="training">Prompts / Instrucciones</Label>
          <Textarea
            id="training"
            placeholder="Escribe las instrucciones para el asistente. Ej: Eres un asistente especializado en ventas..."
            value={training}
            onChange={(e) => setTraining(e.target.value)}
            rows={10}
          />
          <p className="text-sm text-gray-500">
            Los datos del entrenamiento se guardan localmente.
          </p>
        </div>
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? "Guardando..." : "Guardar"}
        </Button>
      </CardContent>
    </Card>
  );
}
