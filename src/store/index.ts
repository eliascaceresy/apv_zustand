import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";
import type { PatientDraftType, PatientType } from "../types";

type PatientState = {
  patients: PatientType[];
  addPatient: (patient: PatientDraftType) => void;
  deletePatient: (id: PatientType["id"]) => void;
};

export const usePatientStore = create<PatientState>(set => ({
  patients: [],
  addPatient: patient => {
    set(state => ({
      patients: [...state.patients, { ...patient, id: uuidv4() }],
    }));
  },
  deletePatient: id => {
    set(state => ({
      patients: state.patients.filter(patient => patient.id !== id),
    }));
  },
}));
