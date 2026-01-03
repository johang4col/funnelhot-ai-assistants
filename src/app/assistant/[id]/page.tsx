"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { useAssistantById } from "../../../stores/assistants.store";
import { AssistantInfo } from "../../../components/training/assistant-info";
import { TrainingSection } from "../../../components/training/training-section";
import { ChatSimulator } from "../../../components/training/chat-simulator";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default function TrainingPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const assistant = useAssistantById(id);

  if (!assistant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Asistente no encontrado
          </h1>
          <p className="text-gray-500 mb-4">
            El asistente que buscas no existe o fue eliminado.
          </p>
          <Button onClick={() => router.push("/")}>Volver al inicio</Button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button
            variant="ghost"
            onClick={() => router.push("/")}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver
          </Button>
          <AssistantInfo assistant={assistant} />
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <TrainingSection assistant={assistant} />
          <ChatSimulator assistant={assistant} />
        </div>
      </div>
    </main>
  );
}
