import { usePatientStore } from "../store";
import type { PatientType } from "../types";
import PatientDetailItem from "./PatientDetailItem";

type PatientListItemProps = {
  patient: PatientType;
};

const PatientListItem = ({ patient }: PatientListItemProps) => {
  const { deletePatient, editPatient } = usePatientStore();

  return (
    <div className="bg-white shadow-md px-5 py-10 rounded-lg mb-5">
      <PatientDetailItem label="ID" value={String(patient.id)} />
      <PatientDetailItem label="Nombre" value={patient.name} />
      <PatientDetailItem label="Propietario" value={patient.caretaker} />
      <PatientDetailItem label="Email" value={patient.email} />
      <PatientDetailItem label="Fecha Alta" value={patient.date.toString()} />
      <PatientDetailItem label="Síntomas" value={patient.symptoms} />
      <div className="flex justify-between mt-10 gap-3">
        <button
          type="button"
          className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-lg cursor-pointer"
          onClick={() => editPatient(patient)}
        >
          Editar
        </button>
        <button
          type="button"
          className="py-2 px-10 bg-red-600 hover:bg-red-700 text-white font-bold uppercase rounded-lg cursor-pointer"
          onClick={() => deletePatient(patient.id)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default PatientListItem;
