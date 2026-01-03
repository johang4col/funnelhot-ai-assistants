import { Bot } from "lucide-react";
import { Button } from "../ui/button";

type EmptyStateProps = {
  onCreateClick: () => void;
};

export function EmptyState({ onCreateClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
        <Bot className="w-8 h-8 text-primary" />
      </div>
      <h2 className="text-xl font-semibold text-gray-900 mb-2">
        No tienes asistentes aún
      </h2>
      <p className="text-gray-500 text-center mb-6 max-w-sm">
        Crea tu primer asistente IA para comenzar a automatizar las
        interacciones con tus leads.
      </p>
      <Button onClick={onCreateClick}>Crear Asistente</Button>
    </div>
  );
}
