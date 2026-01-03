"use client";

import { MoreVertical, Pencil, Trash2, GraduationCap } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import { useAssistantActions } from "../../stores/assistants.store";

import { useUIActions } from "../../stores/ui.store";
import type { Assistant } from "../../types/assistant.types";

type AssistantCardProps = {
  assistant: Assistant;
};

export function AssistantCard({ assistant }: AssistantCardProps) {
  const router = useRouter();
  const { deleteAssistant } = useAssistantActions();
  const { openEditModal } = useUIActions();

  const handleDelete = () => {
    deleteAssistant(assistant.id);
    toast.success("Asistente eliminado correctamente");
  };

  const handleTrain = () => {
    router.push(`/assistant/${assistant.id}`);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">
          {assistant.name}
        </CardTitle>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => openEditModal(assistant.id)}>
              <Pencil className="h-4 w-4 mr-2" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleTrain}>
              <GraduationCap className="h-4 w-4 mr-2" />
              Entrenar
            </DropdownMenuItem>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <DropdownMenuItem
                  onSelect={(e) => e.preventDefault()}
                  className="text-red-600"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Eliminar
                </DropdownMenuItem>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>¿Eliminar asistente?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Esta acción no se puede deshacer. El asistente
                    {assistant.name} será eliminado permanentemente.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDelete}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    Eliminar
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 text-sm text-gray-500">
          <div className="flex justify-between">
            <span>Idioma:</span>
            <span className="font-medium text-gray-900">
              {assistant.language}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Tono:</span>
            <span className="font-medium text-gray-900">{assistant.tone}</span>
          </div>
          <div className="flex justify-between">
            <span>Audio:</span>
            <span className="font-medium text-gray-900">
              {assistant.audioEnabled ? "Habilitado" : "Deshabilitado"}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
