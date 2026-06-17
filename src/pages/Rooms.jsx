import RoomTable from "../components/RoomTable";

export default function Rooms({ rooms, setRooms }) {
  return (
    <div>
      <h1 className="text-white text-4xl font-bold mb-6">Rooms</h1>
      <RoomTable rooms={rooms} setRooms={setRooms} />
    </div>
  );
}
