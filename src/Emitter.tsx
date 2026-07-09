
import { emitter} from "./data/parts";

type EmitterProps = {
  selectedEmitterName: string;
  selectedEmitterFinish: string;
};

function Emitter({
  selectedEmitterName,
  selectedEmitterFinish
}: EmitterProps) {
  const selectedEmitterImage = emitter.find(
    (part) => part.name === selectedEmitterName && part.finish === selectedEmitterFinish)?.image ?? "";

  return (
    <div className="saber-part emitter">
        <div className="saber-part__container">
          <div className="saber-part__image-container">
            {selectedEmitterName && (
              <img
                className="saber-part__image"
                src={selectedEmitterImage}
                alt={selectedEmitterName}
              />
            )}
          </div>
        </div>
    </div>
  );
}

export default Emitter;