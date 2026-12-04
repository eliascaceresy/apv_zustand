type PatientDetailItemProps = {
  label: string;
  value: string;
};

const PatientDetailItem = ({ label, value }: PatientDetailItemProps) => {
  return (
    <p className="font-bold text-gray-700 uppercase">
      {label}: {""}
      <span className="font-normal normal-case">{value}</span>
    </p>
  );
};

export default PatientDetailItem;
