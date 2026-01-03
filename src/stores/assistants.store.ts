import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useShallow } from "zustand/react/shallow";
import { v4 as uuidv4 } from "uuid";
import type {
  Assistant,
  CreateAssistantInput,
  UpdateAssistantInput,
} from "../types/assistant.types";

type AssistantsStore = {
  assistants: Assistant[];
  addAssistant: (input: CreateAssistantInput) => void;
  updateAssistant: (id: string, input: UpdateAssistantInput) => void;
  deleteAssistant: (id: string) => void;
  updateTraining: (id: string, training: string) => void;
};

const useAssistantsStore = create<AssistantsStore>()(
  persist(
    (set) => ({
      assistants: [],

      addAssistant: (input) => {
        const now = new Date().toISOString();
        const newAssistant: Assistant = {
          ...input,
          id: uuidv4(),
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          assistants: [...state.assistants, newAssistant],
        }));
      },

      updateAssistant: (id, input) => {
        set((state) => ({
          assistants: state.assistants.map((assistant) =>
            assistant.id === id
              ? { ...assistant, ...input, updatedAt: new Date().toISOString() }
              : assistant
          ),
        }));
      },

      deleteAssistant: (id) => {
        set((state) => ({
          assistants: state.assistants.filter((a) => a.id !== id),
        }));
      },

      updateTraining: (id, training) => {
        set((state) => ({
          assistants: state.assistants.map((assistant) =>
            assistant.id === id
              ? { ...assistant, training, updatedAt: new Date().toISOString() }
              : assistant
          ),
        }));
      },
    }),
    {
      name: "assistants-storage",
      partialize: (state) => ({ assistants: state.assistants }),
    }
  )
);

export const useAssistants = () =>
  useAssistantsStore((state) => state.assistants);

export const useAssistantById = (id: string) =>
  useAssistantsStore((state) => state.assistants.find((a) => a.id === id));

export const useAssistantActions = () =>
  useAssistantsStore(
    useShallow((state) => ({
      addAssistant: state.addAssistant,
      updateAssistant: state.updateAssistant,
      deleteAssistant: state.deleteAssistant,
      updateTraining: state.updateTraining,
    }))
  );
