// src/pages/Stagiaires.js
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getStagiairesByGroup,
  decrementDiscipline,
  incrementDiscipline,
} from "../features/stagiairesSlice";
import { addAbsence, deleteAbsence } from "../features/absenceSlice";

export default function Stagiaires() {
  const dispatch = useDispatch();

  const stagiaires = useSelector((state) => state.stagiaires.list);
  const filter = useSelector((state) => state.stagiaires.filterGroup);
  const absences = useSelector((state) => state.absences.list);

  const [checked, setChecked] = useState({});

  const groups = ["G1", "G2", "G3"];

  const filtered =
    filter === "ALL"
      ? stagiaires
      : stagiaires.filter((s) => s.groupId === filter);

  const toggle = (cef) => {
    setChecked((prev) => ({ ...prev, [cef]: !prev[cef] }));
  };

  const save = (s) => {
    if (!checked[s.cef]) return;

    dispatch(addAbsence({ cef: s.cef, groupId: s.groupId }));
    dispatch(decrementDiscipline(s.cef));

    setChecked((prev) => ({ ...prev, [s.cef]: false }));
  };

  const cancelAbsence = (s) => {
    // نجد جميع الغيابات ديال هاد الستاجiaire
    const abs = absences.filter((a) => a.cef === s.cef);
    if (abs.length > 0) {
      // نحيد أول غياب (أو يمكن نعمله حسب التاريخ)
      dispatch(deleteAbsence(abs[abs.length - 1].id));
      dispatch(incrementDiscipline(s.cef));
    }
  };

  return (
    <div className="container">
      <h2>Liste des stagiaires</h2>

      <select
        className="form-select w-25 mb-3"
        value={filter}
        onChange={(e) => dispatch(getStagiairesByGroup(e.target.value))}
      >
        <option value="ALL">Tous les groupes</option>
        {groups.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>CEF</th>
            <th>Nom</th>
            <th>Groupe</th>
            <th>Discipline</th>
            <th>Absent ?</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((s) => (
            <tr key={s.cef}>
              <td>{s.cef}</td>
              <td>{s.nom}</td>
              <td>{s.groupId}</td>
              <td>{s.discipline}</td>
              <td>
                <input
                  type="checkbox"
                  checked={!!checked[s.cef]}
                  onChange={() => toggle(s.cef)}
                />
              </td>
              <td className="d-flex gap-2">
                <button
                  className="btn btn-success btn-sm"
                  onClick={() => save(s)}
                >
                  Save Absence
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => cancelAbsence(s)}
                >
                  Annuler Absence
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
