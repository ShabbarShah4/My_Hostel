import FeeTable from "../components/FeeTable";

export default function Fees({ fees, setFees }) {
  return (
    <div>
      <h1 className="text-white text-4xl font-bold mb-6">Fees</h1>
      <FeeTable fees={fees} setFees={setFees} />
    </div>
  );
}
