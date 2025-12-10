// src/features/stagiairesSlice.js
import { createSlice } from "@reduxjs/toolkit";

const stagiairesSlice = createSlice({
  name: "stagiaires",
  initialState: {
    list: [
      { cef: "1001", prenom: "Hajar",nom:"taleb", groupId: "G1", discipline: 20 },
      { cef: "1002", prenom: "Sara", nom:"taleb" ,groupId: "G1", discipline: 20 },
      { cef: "1003", prenom: "Aya", nom:"taleb", groupId: "G2", discipline: 20 },
    ],
    filterGroup: "ALL",
  },
  reducers: {
    getStagiairesByGroup: (state, action) => {
      state.filterGroup = action.payload;
    },
    decrementDiscipline: (state, action) => {
      const st = state.list.find((s) => s.cef === action.payload);
      if (st) st.discipline = Math.max(0, st.discipline - 1);
    },
    incrementDiscipline: (state, action) => {
      const st = state.list.find((s) => s.cef === action.payload);
      if (st) st.discipline += 1;
    },
  },
});

export const { getStagiairesByGroup, decrementDiscipline, incrementDiscipline } =
  stagiairesSlice.actions;
export default stagiairesSlice.reducer;
