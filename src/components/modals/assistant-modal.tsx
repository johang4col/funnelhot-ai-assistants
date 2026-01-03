"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { StepOneForm } from "./step-one-form";
import { StepTwoForm } from "./step-two-form";
import {
  useAssistantById,
  useAssistantActions,
} from "../../stores/assistants.store";
import {
  useIsModalOpen,
  useModalStep,
  useEditingAssistantId,
  useUIActions,
} from "../../stores/ui.store";
import type { StepOneData, StepTwoData } from "../../schemas/assistant.schema";

export function AssistantModal() {
  const isOpen = useIsModalOpen();
  const step = useModalStep();
  const editingId = useEditingAssistantId();
  const { closeModal, nextStep, prevStep } = useUIActions();
  const { addAssistant, updateAssistant } = useAssistantActions();

  const editingAssistant = useAssistantById(editingId || "");
  const isEditing = !!editingId;

  const [stepOneData, setStepOneData] = useState<StepOneData | null>(null);

  const handleStepOneNext = (data: StepOneData) => {
    setStepOneData(data);
    nextStep();
  };

  const handleStepTwoSubmit = (data: StepTwoData) => {
    if (!stepOneData) return;

    const assistantData = {
      ...stepOneData,
      ...data,
    };

    if (isEditing && editingId) {
      updateAssistant(editingId, assistantData);
      toast.success("Asistente actualizado correctamente");
    } else {
      addAssistant(assistantData);
      toast.success("Asistente creado correctamente");
    }

    handleClose();
  };

  const handleClose = () => {
    setStepOneData(null);
    closeModal();
  };

  const handleBack = () => {
    prevStep();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Editar Asistente" : "Crear Asistente"}
          </DialogTitle>
          {/* Indicador de pasos */}
          <div className="flex items-center justify-center gap-2 pt-4">
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                step >= 1
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              1
            </div>
            <div
              className={`w-12 h-1 ${step >= 2 ? "bg-primary" : "bg-muted"}`}
            />
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                step >= 2
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              2
            </div>
          </div>
        </DialogHeader>

        {step === 1 && (
          <StepOneForm
            defaultValues={
              editingAssistant
                ? {
                    name: editingAssistant.name,
                    language: editingAssistant.language,
                    tone: editingAssistant.tone,
                  }
                : stepOneData || undefined
            }
            onNext={handleStepOneNext}
            onCancel={handleClose}
          />
        )}

        {step === 2 && (
          <StepTwoForm
            defaultValues={
              editingAssistant
                ? {
                    responseLength: editingAssistant.responseLength,
                    audioEnabled: editingAssistant.audioEnabled,
                  }
                : undefined
            }
            onSubmit={handleStepTwoSubmit}
            onBack={handleBack}
            isEditing={isEditing}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
