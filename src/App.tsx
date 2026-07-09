import { useState } from 'react';
import { emitter, switches, body, pommel } from "./data/parts";
import Emitter from './Emitter';
import Switch from './Switch';
import Body from './Body';
import Pommel from './Pommel';
import BuildSummary from './BuildSummary';
import './App.scss'



function App() {
  const finishes = [...new Set(emitter.map((part) => part.finish))];
  const emitterNames = [...new Set(emitter.map((part) => part.name))];
  const switchNames = [...new Set(switches.map((part) => part.name))];
  const bodyNames = [...new Set(body.map((part) => part.name))];
  const pommelNames = [...new Set(pommel.map((part) => part.name))];



  const [selectedFinish, setSelectedFinish] = useState(finishes[0]);
  const [selectedEmitterFinish, setSelectedEmitterFinish] = useState("chrome");
  const [selectedEmitterName, setSelectedEmitterName] = useState(emitterNames[0]);
  const [selectedSwitchName, setSelectedSwitchName] = useState(switchNames[0]);
  const [selectedSwitchFinish, setSelectedSwitchFinish] = useState("standard");
  const [selectedBodyFinish, setSelectedBodyFinish] = useState("chrome");
  const [selectedBodyName, setSelectedBodyName] = useState(bodyNames[0]);
  const [selectedPommelName, setSelectedPommelName] = useState(pommelNames[0]);
  const [selectedPommelFinish, setSelectedPommelFinish] = useState("chrome");

  const availableEmitterFinishes = emitter.filter((part) => part.name === selectedEmitterName).map((part) => part.finish);
  const availableBodyFinishes = body.filter((part) => part.name === selectedBodyName).map((part) => part.finish);
  const availableSwitchFinishes = switches.filter((part) => part.name === selectedSwitchName).map((part) => part.finish);
  const availablePommelFinishes = pommel.filter((part) => part.name === selectedPommelName).map((part) => part.finish);
  const availableEmitterNames = emitter.filter((part) => part.finish === selectedEmitterFinish).map((part) => part.name);
  const availableSwitchNames = switches.filter((part) => part.finish === selectedSwitchFinish).map((part) => part.name);
  const availableBodyNames = body.filter((part) => part.finish === selectedBodyFinish).map((part) => part.name);
  const availablePommelNames = pommel.filter((part) => part.finish === selectedPommelFinish).map((part) => part.name);

  return (
    <div className="saber-holster">
      <div className="page-heading">
        <h1>Lightsaber Builder</h1>
      </div>
      <BuildSummary
        finishes={finishes}
        selectedFinish={selectedFinish}
        setSelectedFinish={setSelectedFinish}

        selectedEmitterFinish={selectedEmitterFinish}
        setSelectedEmitterFinish={setSelectedEmitterFinish}
        availableEmitterFinishes={availableEmitterFinishes}
        selectedEmitterName={selectedEmitterName}
        setSelectedEmitterName={setSelectedEmitterName}
        emitterNames={emitterNames}
        availableEmitterNames={availableEmitterNames}

        selectedSwitchFinish={selectedSwitchFinish}
        setSelectedSwitchFinish={setSelectedSwitchFinish}
        availableSwitchFinishes={availableSwitchFinishes}
        selectedSwitchName={selectedSwitchName}
        setSelectedSwitchName={setSelectedSwitchName}
        switchNames={switchNames}  
        availableSwitchNames={availableSwitchNames}

        selectedBodyFinish={selectedBodyFinish}
        setSelectedBodyFinish={setSelectedBodyFinish}
        availableBodyFinishes={availableBodyFinishes}
        selectedBodyName={selectedBodyName}
        setSelectedBodyName={setSelectedBodyName}
        bodyNames={bodyNames}
        availableBodyNames={availableBodyNames}

        selectedPommelFinish={selectedPommelFinish}
        setSelectedPommelFinish={setSelectedPommelFinish}
        availablePommelFinishes={availablePommelFinishes}
        selectedPommelName={selectedPommelName}
        setSelectedPommelName={setSelectedPommelName}
        pommelNames={pommelNames}
        availablePommelNames={availablePommelNames}
      />
      <Emitter
        selectedEmitterName={selectedEmitterName}
        selectedEmitterFinish={selectedEmitterFinish}
      />
      <Switch
        selectedSwitchName={selectedSwitchName}
        selectedSwitchFinish={selectedSwitchFinish}
      />
      <Body
        selectedBodyName={selectedBodyName}
        selectedBodyFinish={selectedBodyFinish}
      />
      <Pommel
        selectedPommelName={selectedPommelName}
        selectedPommelFinish={selectedPommelFinish}
      />
    </div>
  );
}

export default App;