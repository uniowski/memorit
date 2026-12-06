import { useEffect } from "react";
import { useStore } from "../../store";
import Row from "./Row";
import "./Stats.scss";

const Stats = () => {
  const memoritStats = useStore((store) => store.memoritStats);
  const setMemoritStats = useStore((store) => store.setMemoritStats);

  useEffect(() => {
    const storedStats = localStorage.getItem("myMemoritStats");
    if (storedStats) {
      try {
        const parsedStats = JSON.parse(storedStats);
        setMemoritStats(parsedStats);
      } catch (error) {
        console.error("Błąd podczas parsowania statystyk:", error);
      }
    }
  }, [setMemoritStats]);

  return (
    <div className="stats-container">
      {Array.isArray(memoritStats) && memoritStats.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Level</th>
              <th>Moves (Hits/Misses)</th>
              <th>Hits Ratio</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {memoritStats.map((item, index) => (
              <Row key={`${item.date}-${index}`} item={item} />
            ))}
          </tbody>
        </table>
      ) : (
        <p className="stats-not-found">Nie znaleziono danych do wyświetlenia.</p>
      )}
    </div>
  );
};

export default Stats;
