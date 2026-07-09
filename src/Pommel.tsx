
import { pommel} from "./data/parts";

type PommelProps = {
  selectedPommelName: string;
  selectedPommelFinish: string;
};

function Pommel({
  selectedPommelName,
  selectedPommelFinish
}: PommelProps) {
  const selectedPommelImage = pommel.find(
    (part) => part.name === selectedPommelName && part.finish === selectedPommelFinish)?.image ?? "";

  return (
    <div className="saber-part pommel">
        <div className="saber-part__container">
          <div className="saber-part__image-container">
            {selectedPommelName && (
              <img
                className="saber-part__image"
                src={selectedPommelImage}
                alt={selectedPommelName}
              />
            )}
          </div>
        </div>
    </div>
  );
}

export default Pommel;