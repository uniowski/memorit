import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../../store";
import config from "../../config.json";
import "./NavBar.scss";

const NavBar = () => {
  const level = useStore((store) => store.level);
  const setLevel = useStore((store) => store.setLevel);
  const navigate = useNavigate();

  return (
    <div className="nabar">
      <Link className="navbar-item" to={"/"}>
        <p>Game</p>
      </Link>

      <Link className="navbar-item" to={"/stats"}>
        <p>Stats</p>
      </Link>

      <select
        className="navbar-item level-selector"
        value={level}
        onChange={(e) => {
          setLevel(parseInt(e.target.value));
          navigate("/");
        }}
      >
        {config.levels.map(({ level, value }) => (
          <option className="level-option" key={value} value={value}>
            {level}
          </option>
        ))}
      </select>
    </div>
  );
};
export default NavBar;
