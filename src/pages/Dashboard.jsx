import DashboardCard from "../components/DashboardCard";

import {
  FaUsers,
  FaBed,
  FaMoneyBill,
} from "react-icons/fa";

export default function Dashboard({ students, rooms, fees }) {
  const totalFeesCollected = fees
    .filter((fee) => fee.status === "Paid")
    .reduce((sum, fee) => sum + Number(fee.amount || 0), 0);

  return (
    <div>
      <h1 className="text-white text-4xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <DashboardCard
          title="Students"
          value={students.length}
          icon={<FaUsers />}
        />

        <DashboardCard
          title="Rooms"
          value={rooms.length}
          icon={<FaBed />}
        />

        <DashboardCard
          title="Fees Collected"
          value={`Rs. ${totalFeesCollected.toLocaleString()}`}
          icon={<FaMoneyBill />}
        />
      </div>
    </div>
  );
}
