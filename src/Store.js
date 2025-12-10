// src/store.js
import { configureStore } from "@reduxjs/toolkit";
import stagiairesReducer from "./features/stagiairesSlice";
import absencesReducer from "./features/absenceSlice";

const store = configureStore({
  reducer: {
    stagiaires: stagiairesReducer,
    absences: absencesReducer,
  },
});

export default store;
