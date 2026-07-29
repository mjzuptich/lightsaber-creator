import { useState } from 'react';
import { saberParts, type PartType, type SelectedSaberParts } from "./data/parts";
import BuildSummary from './BuildSummary';
import SaberPart from './SaberPart';
import './App.scss'

function App() {
  const finishes = [...new Set(saberParts.emitter.map((part) => part.finish))];
  const emitterNames = [...new Set(saberParts.emitter.map((part) => part.name))];
  const switchNames = [...new Set(saberParts.switches.map((part) => part.name))];
  const bodyNames = [...new Set(saberParts.body.map((part) => part.name))];
  const pommelNames = [...new Set(saberParts.pommel.map((part) => part.name))];

  const [selectedFinish, setSelectedFinish] = useState(finishes[0]);

  const [selectedPart, setSelectedPart] = useState<SelectedSaberParts>({
    emitter: {
      name: emitterNames[0],
      finish: "chrome",
      partType: "emitter"
    },
    switches: {
      name: switchNames[0],
      finish: "standard",
      partType: "switches"
    },
    body: {
      name: bodyNames[0],
      finish: "chrome",
      partType: "body"
    },
    pommel: {
      name: pommelNames[0],
      finish: "chrome",
      partType: "pommel"
    },
  });
  const updatePart = (
    partType: PartType,
    field: "name" | "finish",
    newValue: string
  ) => {
    setSelectedPart((currentSelectedPart) => ({
      ...currentSelectedPart,
      [partType]: {
        ...currentSelectedPart[partType],
        [field]: newValue,
      },
    }));
  };
  const availableEmitterFinishes = saberParts.emitter.filter((part) => part.name === selectedPart.emitter.name).map((part) => part.finish);
  const availableBodyFinishes = saberParts.body.filter((part) => part.name === selectedPart.body.name).map((part) => part.finish);
  const availableSwitchFinishes = saberParts.switches.filter((part) => part.name === selectedPart.switches.name).map((part) => part.finish);
  const availablePommelFinishes = saberParts.pommel.filter((part) => part.name === selectedPart.pommel.name).map((part) => part.finish);
  const availableEmitterNames = saberParts.emitter.filter((part) => part.finish === selectedPart.emitter.finish).map((part) => part.name);
  const availableSwitchNames = saberParts.switches.filter((part) => part.finish === selectedPart.switches.finish).map((part) => part.name);
  const availableBodyNames = saberParts.body.filter((part) => part.finish === selectedPart.body.finish).map((part) => part.name);
  const availablePommelNames = saberParts.pommel.filter((part) => part.finish === selectedPart.pommel.finish).map((part) => part.name);

  return (
    <div className="saber-holster">
      <div className="page-heading">
        <h1>Lightsaber Builder</h1>
      </div>
      <BuildSummary
        finishes={finishes}
        selectedFinish={selectedFinish}
        setSelectedFinish={setSelectedFinish}
        selectedPart={selectedPart}
        updatePart={updatePart}

        availableEmitterFinishes={availableEmitterFinishes}
        emitterNames={emitterNames}
        availableEmitterNames={availableEmitterNames}

        availableSwitchFinishes={availableSwitchFinishes}
        switchNames={switchNames}  
        availableSwitchNames={availableSwitchNames}


        availableBodyFinishes={availableBodyFinishes}
        bodyNames={bodyNames}
        availableBodyNames={availableBodyNames}

        availablePommelFinishes={availablePommelFinishes}
        pommelNames={pommelNames}
        availablePommelNames={availablePommelNames}
      />
      <SaberPart selectedPart={selectedPart.emitter}/>
      <SaberPart selectedPart={selectedPart.switches}/>
      <SaberPart selectedPart={selectedPart.body}/>
      <SaberPart selectedPart={selectedPart.pommel}/>
    </div>
  );
}

export default App;