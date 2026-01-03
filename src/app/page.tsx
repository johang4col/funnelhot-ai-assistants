"use client";

import { useAssistants } from "../stores/assistants.store";
import { useUIActions } from "../stores/ui.store";
import { AssistantModal } from "../components/modals/assistant-modal";
import { AssistantCard } from "../components/assistants/assistant-card";
import { EmptyState } from "../components/assistants/empty-state";
import { Button } from "../components/ui/button";
import { Plus } from "lucide-react";

export default function Home() {
  const assistants = useAssistants();
  const { openCreateModal } = useUIActions();

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Asistentes IA
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Gestiona tus asistentes para automatizar interacciones con leads
              </p>
            </div>
            <Button onClick={openCreateModal}>
              <Plus className="w-4 h-4 mr-2" />
              Crear Asistente
            </Button>
          </div>
        </div>
      </header>

      {/* Contenido */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {assistants.length === 0 ? (
          <EmptyState onCreateClick={openCreateModal} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assistants.map((assistant) => (
              <AssistantCard key={assistant.id} assistant={assistant} />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <AssistantModal />
    </main>
  );
}
