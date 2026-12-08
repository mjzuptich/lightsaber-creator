type BuildSummaryProps = {
  emitterNames: string[];
  availableEmitterFinishes: string[];
  availableEmitterNames: string[];

  selectedPart: {
    emitter: { name: string; finish: string };
    switches: { name: string; finish: string };
    body: { name: string; finish: string };
    pommel: { name: string; finish: string };
  };

  updatePart: (
    partType: "emitter" | "switches" | "body" | "pommel",
    field: "name" | "finish",
    newValue: string
  ) => void;

  finishes: string[];
  selectedFinish:  string;
  setSelectedFinish: (name: string) => void; 

  switchNames: string[];
  availableSwitchFinishes: string[];  
  availableSwitchNames: string[];

  bodyNames: string[];
  availableBodyFinishes: string[];
  availableBodyNames: string[];
  
  pommelNames: string[];
  availablePommelFinishes: string[];
  availablePommelNames: string[];
};

function BuildSummary({
  selectedPart,
  updatePart,
  availableEmitterFinishes,
  emitterNames,
  availableEmitterNames,


  availableSwitchFinishes,
  switchNames,
  availableSwitchNames,

  availableBodyFinishes,
  bodyNames,
  availableBodyNames,

  availablePommelFinishes,
  pommelNames,
  availablePommelNames,

}: BuildSummaryProps) {
  const findPrevName = (
    selectedPart: { name: string },
    availableNames: string[],
    setSelectedName: (name: string) => void
  ) => {
    const currentIndex = availableNames.findIndex((name) => name === selectedPart.name);
    if (currentIndex === -1) return;

    const previousIndex = (currentIndex - 1 + availableNames.length) % availableNames.length;
    setSelectedName(availableNames[previousIndex]);
  };
  
  const findNextName = (
    selectedPart: { name: string },
    availableNames: string[],
    setSelectedName: (name: string) => void
  ) => {
    const currentIndex = availableNames.findIndex((name) => name === selectedPart.name);
    if (currentIndex === -1) return;

    const nextIndex = (currentIndex + 1) % availableNames.length;
    setSelectedName(availableNames[nextIndex]);
  };

  const selectFinish = (
    selectedPart: { finish: string },
    finishes: string[],
    setSelectedFinish: (name: string) => void,
  ) => {
    const currentFinish = finishes.findIndex(
      (finish) => finish === selectedPart.finish
    );

    const nextFinish = (currentFinish + 1) % finishes.length;

    setSelectedFinish(finishes[nextFinish]);
  };
  const alignPartNames = (
    nameToApply: string,
  ) => {
    if (emitterNames.includes(nameToApply)) {
      if (availableEmitterNames.includes(nameToApply)) {
        {updatePart("emitter", "name", nameToApply);}
      } else {
        {updatePart("emitter", "finish", 'standard');}
        {updatePart("emitter", "name", nameToApply);}
      }
    }
    if (switchNames.includes(nameToApply)) {
      if (availableSwitchNames.includes(nameToApply)) {
        {updatePart("switches", "name", nameToApply);}
      } else {
        {updatePart("switches", "finish", 'standard');}
        {updatePart("switches", "name", nameToApply);}
      }
    }
    if (bodyNames.includes(nameToApply)) {
      if (availableBodyNames.includes(nameToApply)) {
        {updatePart("body", "name", nameToApply);}
      } else {
        {updatePart("body", "finish", 'standard');}
        {updatePart("body", "name", nameToApply);}
      }
    }
    if (pommelNames.includes(nameToApply)) {
      if (availablePommelNames.includes(nameToApply)) {
      {updatePart("pommel", "name", nameToApply);}
      } else {
        {updatePart("pommel", "finish", 'standard');}
        {updatePart("pommel", "name", nameToApply);}
      }
    }
  }

  const alignFinish = (
    finishToApply: string,
  ) => {
    if (availableEmitterFinishes.includes(finishToApply)) {updatePart("emitter", "finish", finishToApply);console.log("emitter finish updated to: " + finishToApply);}
    if (availableSwitchFinishes.includes(finishToApply)) {updatePart("switches", "finish", finishToApply);console.log("switch finish updated to: " + finishToApply);}
    if (availableBodyFinishes.includes(finishToApply)) {updatePart("body", "finish", finishToApply);console.log("body finish updated to: " + finishToApply);}
    if (availablePommelFinishes.includes(finishToApply)) {updatePart("pommel", "finish", finishToApply);console.log("pommel finish updated to: " + finishToApply);}
  }

  return (
    <div className="build-summary">
      <div className="build-summary__part build-summary__guide">
        <div className="build-summary__nav-arrow build-summary__nav-arrow--previous">
          <button className="previous"></button>
        </div>
        <div className="build-summary__nav-arrow build-summary__nav-arrow--next">
          <button className="next"></button>
        </div>        
        <div className="build-summary__guide-text">select</div>
        <span className="build-summary__finish-type chrome"></span><span className="build-summary__guide-text">change finish</span>
        <button className="set-name set-name--guide"></button><span  className="build-summary__guide-text">sync (if&nbsp;available)</span>
      </div>
      <div className="build-summary__part">
        <div className="build-summary__nav-arrow build-summary__nav-arrow--previous">
          <button className="previous" onClick={() => findPrevName(selectedPart.emitter, availableEmitterNames, (newName) => updatePart("emitter", "name", newName))}></button>
        </div>
         <button className="set-name" onClick={() => alignPartNames(selectedPart.emitter.name)}></button>
        <div className="build-summary__info">
          <span className="build-summary-name">{selectedPart.emitter.name}</span>
          <div className="build-summary__finish">
            <button name="emitter-finish" className="build-summary__finish-button" onClick={() => selectFinish( selectedPart.emitter, availableEmitterFinishes, (newFinish) => updatePart("emitter", "finish", newFinish))}>
            <span className="build-summary__finish-name">{selectedPart.emitter.finish}</span>
            <span className={`build-summary__finish-type ${selectedPart.emitter.finish}`}></span></button>
          </div>
        </div>
        <button className="set-name" onClick={() => alignFinish(selectedPart.emitter.finish)}></button>
        <div className="build-summary__nav-arrow build-summary__nav-arrow--next">
          <button className="previous" onClick={() => findNextName(selectedPart.emitter, availableEmitterNames, (newName) => updatePart("emitter", "name", newName))}></button>
        </div>
      </div>
      <div className="build-summary__part">
        <div className="build-summary__nav-arrow build-summary__nav-arrow--previous">
          <button className="previous" onClick={() => findPrevName(selectedPart.emitter, availableEmitterNames, (newName) => updatePart("emitter", "name", newName))}></button>
        </div>
         <button className="set-name" onClick={() => alignPartNames(selectedPart.emitter.name)}></button>
        <div className="build-summary__info">
          <span className="build-summary-name">{selectedPart.emitter.name}</span>
          <div className="build-summary__finish">
            <button name="emitter-finish" className="build-summary__finish-button" onClick={() => selectFinish( selectedPart.emitter, availableEmitterFinishes, (newFinish) => updatePart("emitter", "finish", newFinish))}>
            <span className="build-summary__finish-name">{selectedPart.emitter.finish}</span>
            <span className={`build-summary__finish-type ${selectedPart.emitter.finish}`}></span></button>
          </div>
        </div>
        <button className="set-name" onClick={() => alignFinish(selectedPart.emitter.finish)}></button>
        <div className="build-summary__nav-arrow build-summary__nav-arrow--next">
          <button className="previous" onClick={() => findNextName(selectedPart.emitter, availableEmitterNames, (newName) => updatePart("emitter", "name", newName))}></button>
        </div>
      </div>
      <div className="build-summary__part">
        <div className="build-summary__nav-arrow build-summary__nav-arrow--previous">
          <button className="previous" onClick={() => findPrevName(selectedPart.switches, availableSwitchNames, (newName) => updatePart("switches", "name", newName))}></button>
        </div>
        <button className="set-name" onClick={() => alignPartNames(selectedPart.switches.name)}></button>
        <div className="build-summary__info">
          <span className="build-summary-name">{selectedPart.switches.name}</span>
          <div className="build-summary__finish">
            <button name="switch-finish" className="build-summary__finish-button" onClick={() => selectFinish( selectedPart.switches, availableSwitchFinishes, (newFinish) => updatePart("switches", "finish", newFinish))}>
              <span className="build-summary__finish-name">{selectedPart.switches.finish}</span>
              <span className={`build-summary__finish-type ${selectedPart.switches.finish}`}></span>
            </button>
          </div>
        </div>
        <button className="set-name" onClick={() => alignFinish(selectedPart.switches.finish)}></button>
        <div className="build-summary__nav-arrow build-summary__nav-arrow--next">
          <button className="previous" onClick={() => findNextName(selectedPart.switches, availableSwitchNames, (newName) => updatePart("switches", "name", newName))}></button>
        </div>
      </div>
      <div className="build-summary__part">
        <div className="build-summary__nav-arrow build-summary__nav-arrow--previous">
          <button className="previous" onClick={() => findPrevName(selectedPart.body, availableBodyNames, (newName) => updatePart("body", "name", newName))}></button>
        </div>
        <button className="set-name" onClick={() => alignPartNames(selectedPart.body.name)}></button>
        <div className="build-summary__info">
          <span className="build-summary-name">{selectedPart.body.name}</span>
          <div className="build-summary__finish">
            <button name="body-finish" className="build-summary__finish-button" onClick={() => selectFinish( selectedPart.body, availableBodyFinishes, (newFinish) => updatePart("body", "finish", newFinish) )}><span className="build-summary__finish-name">{selectedPart.body.finish}</span><span className={`build-summary__finish-type ${selectedPart.body.finish}`}></span></button>
          </div>
        </div>
        <button className="set-name" onClick={() => alignFinish(selectedPart.body.finish)}></button>
        <div className="build-summary__nav-arrow build-summary__nav-arrow--next">
          <button className="previous" onClick={() => findNextName(selectedPart.body, availableBodyNames, (newName) => updatePart("body", "name", newName))}></button>
        </div>
      </div>
      <div className="build-summary__part">
        <div className="build-summary__nav-arrow build-summary__nav-arrow--previous">
          <button className="previous" onClick={() => findPrevName(selectedPart.pommel, availablePommelNames, (newName) => updatePart("pommel", "name", newName))}></button>
        </div>
        <button className="set-name" onClick={() => alignPartNames(selectedPart.pommel.name)}></button>
        <div className="build-summary__info">
          <span className="build-summary-name">{selectedPart.pommel.name}</span>
          <div className="build-summary__finish">
            <button name="pommel-finish" className="build-summary__finish-button" onClick={() => selectFinish( selectedPart.pommel, availablePommelFinishes, (newFinish) => updatePart("pommel", "finish", newFinish) )}><span className="build-summary__finish-name">{selectedPart.pommel.finish}</span><span className={`build-summary__finish-type ${selectedPart.pommel.finish}`}></span></button>
          </div>
        </div>
        <button className="set-name" onClick={() => alignFinish(selectedPart.pommel.finish)}></button>
        <div className="build-summary__nav-arrow build-summary__nav-arrow--next">
          <button className="previous" onClick={() => findNextName(selectedPart.pommel, availablePommelNames, (newName) => updatePart("pommel", "name", newName))}></button>
        </div>
      </div>
    </div>
  );
}

export default BuildSummary;