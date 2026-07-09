
import { switches} from "./data/parts";

type SwitchesProps = {
  selectedSwitchName: string;
  selectedSwitchFinish: string;
};

function Switches({
  selectedSwitchName,
  selectedSwitchFinish
}: SwitchesProps) {
  const selectedSwitchImage = switches.find(
    (part) => part.name === selectedSwitchName && part.finish === selectedSwitchFinish)?.image ?? "";

  return (
    <div className="saber-part switches">
        <div className="saber-part__container">
          <div className="saber-part__image-container">
            {selectedSwitchName && (
              <img
                className="saber-part__image"
                src={selectedSwitchImage}
                alt={selectedSwitchName}
              />
            )}
          </div>
        </div>
    </div>
  );
}

export default Switches;