export default function PlaceList({ places, label, onSelect }) {
  return (
    <div className="list">
      {places.map((place) => (
        <button key={place.id} type="button" onClick={() => onSelect(place)}>
          {label(place)}
        </button>
      ))}
    </div>
  );
}
