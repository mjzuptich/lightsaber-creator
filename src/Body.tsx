
import { body} from "./data/parts";

type BodyProps = {
  selectedBodyName: string;
  selectedBodyFinish: string;
};

function Body({
  selectedBodyName,
  selectedBodyFinish
}: BodyProps) {
  const selectedBodyImage = body.find(
    (part) => part.name === selectedBodyName && part.finish === selectedBodyFinish)?.image ?? "";

  return (
    <div className="saber-part body">
        <div className="saber-part__container">
          <div className="saber-part__image-container">
            {selectedBodyName && (
              <img
                className="saber-part__image"
                src={selectedBodyImage}
                alt={selectedBodyName}
              />
            )}
          </div>
        </div>
    </div>
  );
}

export default Body;