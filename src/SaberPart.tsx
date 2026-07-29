
import { saberParts, type SelectedSaberPart } from "./data/parts";

type SaberPartProps = {
  selectedPart: SelectedSaberPart;
};

function SaberPart({
  selectedPart
}: SaberPartProps) {
  const selectedSaberPartImage = saberParts[selectedPart.partType].find(
    (part) => part.name === selectedPart.name && part.finish === selectedPart.finish)?.image ?? "";
  return (
    <div className={`saber-part ${selectedPart.partType}`}>
        <div className="saber-part__container">
          <div className="saber-part__image-container">
            {selectedPart.name && (
              <img
                className="saber-part__image"
                alt={selectedPart.name}
                src={selectedSaberPartImage}
              />
            )}
          </div>
        </div>
    </div>
  );
}

export default SaberPart;