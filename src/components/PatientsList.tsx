import { usePatientStore } from "../store";
import PatientListItem from "./PatientListItem";

const PatientsList = () => {
  const { patients } = usePatientStore();

  return (
    <>
      <div className="md:w-1/2 lg:w-3/5 md:h-screen">
        <h2 className="font-black text-3xl text-center">Seguimiento Pacientes</h2>
        {patients.length ? (
          <>
            <p className="text-lg mt-5 text-center mb-10">
              Administra tus {""}
              <span className="text-indigo-600 font-bold">Pacientes</span>
            </p>
            <div className="md:h-screen md:overflow-y-scroll px-2">
              {patients.map(patient => (
                <PatientListItem key={patient.id} patient={patient} />
              ))}
            </div>
          </>
        ) : (
          <p className="font-bold mt-5 text-center mb-10">No hay pacientes registrados</p>
        )}
      </div>
    </>
  );
};

export default PatientsList;
