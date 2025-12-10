// src/features/absenceSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [
    // مثال
    // { id: 1, cef: "1001", groupId: "G1", dateAbs: "2025-12-04", sanction: "", justification: "" }
  ],
};

const absenceSlice = createSlice({
  name: "absences",
  initialState,
  reducers: {
    addAbsence: (state, action) => {
      const { cef, groupId } = action.payload;
      state.list.push({
        id: Date.now(),
        cef,
        groupId,
        dateAbs: new Date().toISOString().slice(0, 10),
        sanction: "",          // la sanction sera calculée dans le composant
        justification: "",     // texte ou fichier
      });
    },

    deleteAbsence: (state, action) => {
      const id = action.payload;
      state.list = state.list.filter((a) => a.id !== id);
    },

    editAbsence: (state, action) => {
      const { id, newData } = action.payload;
      const index = state.list.findIndex((a) => a.id === id);
      if (index !== -1) {
        state.list[index] = { ...state.list[index], ...newData };
      }
    },

    justifyAbsence: (state, action) => {
      const { id, justification } = action.payload;
      const abs = state.list.find((a) => a.id === id);
      if (abs) abs.justification = justification;
    },
  },
});

export const { addAbsence, deleteAbsence, editAbsence, justifyAbsence } = absenceSlice.actions;
export default absenceSlice.reducer;
