import { create } from "zustand";

type UIStore = {
  isModalOpen: boolean;
  modalStep: 1 | 2;
  editingAssistantId: string | null;

  isLoading: boolean;

  actions: {
    openCreateModal: () => void;
    openEditModal: (id: string) => void;
    closeModal: () => void;
    nextStep: () => void;
    prevStep: () => void;
    setLoading: (loading: boolean) => void;
  };
};

const useUIStore = create<UIStore>()((set) => ({
  isModalOpen: false,
  modalStep: 1,
  editingAssistantId: null,
  isLoading: false,

  actions: {
    openCreateModal: () =>
      set({
        isModalOpen: true,
        modalStep: 1,
        editingAssistantId: null,
      }),

    openEditModal: (id) =>
      set({
        isModalOpen: true,
        modalStep: 1,
        editingAssistantId: id,
      }),

    closeModal: () =>
      set({
        isModalOpen: false,
        modalStep: 1,
        editingAssistantId: null,
      }),

    nextStep: () => set({ modalStep: 2 }),

    prevStep: () => set({ modalStep: 1 }),

    setLoading: (loading) => set({ isLoading: loading }),
  },
}));

export const useIsModalOpen = () => useUIStore((state) => state.isModalOpen);
export const useModalStep = () => useUIStore((state) => state.modalStep);
export const useEditingAssistantId = () =>
  useUIStore((state) => state.editingAssistantId);
export const useIsLoading = () => useUIStore((state) => state.isLoading);
export const useUIActions = () => useUIStore((state) => state.actions);
