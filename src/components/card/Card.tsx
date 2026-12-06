import { CardProps } from "../../types/types";
import { useStore } from "../../store";
import { triggerFailureHaptic } from "../../utils/haptics";
import "./Card.scss";

const Card = ({ content, pair, isFrontFaced, isMatched }: CardProps) => {
  const flipCard = useStore((store) => store.handleCover);

  return (
    <div
      className="card"
      onClick={() => {
        if (!(isFrontFaced || isMatched)) {
          flipCard(content, pair);
        } else {
          triggerFailureHaptic();
        }
      }}
    >
      <div className={isFrontFaced || isMatched ? "inner rotate" : "inner"}>
        <div className="front">
          <p>?</p>
        </div>
        <div className="back">
          <p>{content}</p>
        </div>
      </div>
    </div>
  );
};
export default Card;
