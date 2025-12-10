// src/pages/Absences.js
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { getStagiairesByGroup } from "../features/stagiairesSlice";

export default function Absences() {
  const dispatch = useDispatch();

  const absences = useSelector((state) => state.absences.list);
  const stagiaires = useSelector((state) => state.stagiaires.list);
  const filter = useSelector((state) => state.stagiaires.filterGroup);

  const groups = ["G1", "G2", "G3"];

  // filtrer les absences par groupe
  const filtered =
    filter === "ALL"
      ? absences
      : absences.filter((a) => a.groupId === filter);

  // trier par date décroissante
  const sorted = filtered
    .slice()
    .sort((a, b) => new Date(b.dateAbs) - new Date(a.dateAbs));

  // calculer le nombre d'absences d'un stagiaire
  const getAbsencesCount = (cef) => {
    return absences.filter((a) => a.cef === cef).length;
  };

  // fonction pour retourner la sanction selon le nombre d'absences
  const getSanction = (count) => {
    if (count >= 1 && count <= 4) return "Mise en garde";
    if (count >= 5 && count <= 12) return "Avertissement";
    if (count > 12) return "Blâme";
    return "";
  };

  // couleur selon sanction
  const getColor = (sanction) => {
    if (sanction === "Mise en garde") return "orange";
    if (sanction === "Avertissement") return "blue";
    if (sanction === "Blâme") return "red";
    return "black";
  };

  return (
    <div className="container">
      <h2>Liste des absences</h2>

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

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Date</th>
            <th>CEF</th>
            <th>Nom & Prénom</th>
            <th>Groupe</th>
            <th>Sanction</th>
          </tr>
        </thead>

        <tbody>
          {sorted.map((a) => {
            const st = stagiaires.find((s) => s.cef === a.cef);
            const absCount = getAbsencesCount(a.cef);
            const sanction = getSanction(absCount);
            const color = getColor(sanction);

            return (
              <tr key={a.id}>
                <td>{a.dateAbs}</td>
                <td>{a.cef}</td>
                <td>{st ? `${st.nom}` : "_"}</td>
                <td>{st ? st.groupId : "_"}</td>
                <td style={{ color }}>{sanction}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
