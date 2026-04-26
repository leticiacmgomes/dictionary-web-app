import axios from "axios";
import { create } from "zustand";

export const useStore = create((set) => ({
  font: "Inter",
  setFont: (value) => set({ font: value }),
  word: "",
  setWord: (word) => set({ word }),
  wordData: null,
  isLoading: false,
  error: null,
  fetchWord: async (word) => {
    set({ isLoading: true, error: null, wordData: null });
    if (!word) {
      set({ isLoading: false, error: "Whoops, can’t be empty…" });
      return;
    }
    setTimeout(async () => {
      try {
        const response = await axios.get(
          `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`,
        );
        set({ isLoading: false, wordData: response.data[0], error: null });
      } catch (error) {
        set({
          isLoading: false,
          error:
            error.response && error.response.data
              ? error.response.data.message
              : "An error occurred",
        });
        console.log(error.response.data);
      }
    }, 1500);
  },
}));
