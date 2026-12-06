import { memoritStatsItem } from "../../types/types";

interface RowProps {
  item: memoritStatsItem;
}

const Row = ({ item }: RowProps) => (
  <tr>
    <td>{item.date}</td>
    <td>{item.level / 3}</td>
    <td>{`${item.moves} (${item.hits}/${item.misses})`}</td>
    <td>
      {item.moves
        ? `${(((item.moves - item.misses) / item.moves) * 100).toFixed(1)}%`
        : "unknown"}
    </td>
    <td>
      {item.minutes}:{item.seconds < 10 ? `0${item.seconds}` : item.seconds}
    </td>
  </tr>
);

export default Row;
