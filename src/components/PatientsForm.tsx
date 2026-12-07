import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "react-toastify";
import type { PatientDraftType } from "../types";
import { usePatientStore } from "../store";
import { useEffect } from "react";

const PatientsForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PatientDraftType>({
    defaultValues: {
      name: "",
      caretaker: "",
      email: "",
      date: new Date(),
      symptoms: "",
    },
  });

  const { addPatient, patientEditing, updatePatient } = usePatientStore();

  useEffect(() => {
    reset(
      patientEditing ?? {
        name: "",
        caretaker: "",
        email: "",
        date: new Date(),
        symptoms: "",
      },
    );
  }, [patientEditing, reset]);

  const onSubmit: SubmitHandler<PatientDraftType> = data => {
    if (patientEditing) {
      updatePatient({ ...data, id: patientEditing.id });
    } else {
      addPatient(data);
    }
    toast.success("Paciente guardado exitosamente!");
    reset();
  };

  return (
    <div className="md:w-1/2 lg:w-2/5 mx-5">
      <h2 className="font-black text-3xl text-center">Seguimiento Pacientes</h2>

      <p className="text-lg mt-5 text-center mb-10">
        Añade Pacientes y {""}
        <span className="text-indigo-600 font-bold">Administralos</span>
      </p>

      <form className="bg-white shadow-md rounded-lg py-10 px-5 mb-10" noValidate onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-5">
          <label htmlFor="name" className="text-sm uppercase font-bold">
            Paciente
          </label>
          <input
            id="name"
            className={`w-full p-3 border border-gray-100 ${errors.name ? "border-red-500" : ""}`}
            type="text"
            placeholder="Nombre del Paciente"
            aria-invalid={true}
            {...register("name", {
              required: "El Nombre del Paciente es obligatorio",
            })}
          />
          {errors.name && (
            <p className="text-red-500" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="caretaker" className="text-sm uppercase font-bold">
            Propietario
          </label>
          <input
            id="caretaker"
            className={`w-full p-3 border border-gray-100 ${errors.caretaker ? "border-red-500" : ""}`}
            type="text"
            placeholder="Nombre del Propietario"
            {...register("caretaker", {
              required: "El Nombre del Propietario es obligatorio",
            })}
          />
          {errors.caretaker && (
            <p className="text-red-500" role="alert">
              {errors.caretaker.message}
            </p>
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="email" className="text-sm uppercase font-bold">
            Email
          </label>
          <input
            id="email"
            className={`w-full p-3 border border-gray-100 ${errors.email ? "border-red-500" : ""}`}
            type="email"
            placeholder="Email de Registro"
            {...register("email", {
              required: "El Email es obligatorio",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Email no válido",
              },
            })}
          />
          {errors.email && (
            <p className="text-red-500" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="date" className="text-sm uppercase font-bold">
            Fecha Alta
          </label>
          <input
            id="date"
            className={`w-full p-3 border border-gray-100 ${errors.date ? "border-red-500" : ""}`}
            type="date"
            {...register("date", {
              required: "La Fecha de Alta es obligatoria",
            })}
          />
          {errors.date && (
            <p className="text-red-500" role="alert">
              {errors.date.message}
            </p>
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="symptoms" className="text-sm uppercase font-bold">
            Síntomas
          </label>
          <textarea
            id="symptoms"
            className={`w-full p-3 border border-gray-100 ${errors.symptoms ? "border-red-500" : ""}`}
            placeholder="Síntomas del paciente"
            {...register("symptoms", {
              required: "Los Síntomas son obligatorios",
            })}
          ></textarea>
          {errors.symptoms && (
            <p className="text-red-500" role="alert">
              {errors.symptoms.message}
            </p>
          )}
        </div>

        <input
          type="submit"
          className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors"
          value="Guardar Paciente"
        />
      </form>
    </div>
  );
};

export default PatientsForm;
