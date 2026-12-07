import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import type { PatientDraftType, PatientType } from "../types";

type PatientState = {
  patients: PatientType[];
  patientEditing: PatientType | null;
  addPatient: (patient: PatientDraftType) => void;
  deletePatient: (id: PatientType["id"]) => void;
  editPatient: (patient: PatientType) => void;
  updatePatient: (patient: PatientType) => void;
};

export const usePatientStore = create<PatientState>()(
  devtools(
    persist(
      set => ({
        patients: [],
        patientEditing: null,
        addPatient: patient => {
          set(state => ({
            patients: [...state.patients, { ...patient, id: uuidv4() }],
          }));
        },
        deletePatient: id => {
          toast.success("Paciente eliminado exitosamente!");
          set(state => ({
            patients: state.patients.filter(patient => patient.id !== id),
          }));
        },
        editPatient: patient => {
          set(() => ({
            patientEditing: patient,
          }));
        },
        updatePatient: updatedPatient => {
          set(state => ({
            patients: state.patients.map(patient => (patient.id === updatedPatient.id ? updatedPatient : patient)),
            patientEditing: null,
          }));
        },
      }),
      {
        name: "patients-storage",
      },
    ),
  ),
);
