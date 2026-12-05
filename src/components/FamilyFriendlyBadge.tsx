import badge from "../assets/druzini-prijazno-podjetje.svg";
import "./FamilyFriendlyBadge.css";

function FamilyFriendlyBadge() {
  return (
    <img
      src={badge}
      alt="Družini prijazno podjetje"
      className="ffb"
    />
  );
}

export default FamilyFriendlyBadge;
