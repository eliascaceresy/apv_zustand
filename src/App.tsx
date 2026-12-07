import { Bounce, ToastContainer } from "react-toastify";
import PatientsForm from "./components/PatientsForm";
import PatientsList from "./components/PatientsList";

function App() {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
      <div className="contianer mx-auto mt-20 md:w-2/3 mx:mx-auto">
        <h1 className="font-black text-5xl text-center md">
          Seguimiento de Pacientes <span className="text-indigo-700">Veterinaria</span>
        </h1>
        <div className="mt-12 md:flex">
          <PatientsForm />
          <PatientsList />
        </div>
      </div>
    </>
  );
}

export default App;
