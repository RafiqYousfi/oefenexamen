import { useParams } from 'react-router-dom';
import data from '../data/data';

function RoomDetail() {
  const { id } = useParams();

  const room = data.find(
    (item) => item.id === Number(id)
  );

  if (!room) {
    return <h1>Zaal niet gevonden</h1>;
  }

  return (
    <div>
      <h1>{room.name}</h1>
      <h2>{room.location}</h2>

      <p>
        Hier komt later een beschrijving van de zaal.
      </p>

      <button>Reserveer deze zaal</button>
    </div>
  );
}

export default RoomDetail;