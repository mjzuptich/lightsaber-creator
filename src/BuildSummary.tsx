type BuildSummaryProps = {
  selectedEmitterFinish: string;
  setSelectedEmitterFinish: (name: string) => void;
  selectedEmitterName: string;
  setSelectedEmitterName: (name: string) => void;
  emitterNames: string[];
  availableEmitterFinishes: string[];
  availableEmitterNames: string[];

  finishes: string[];
  selectedFinish:  string;
  setSelectedFinish: (name: string) => void; 

  selectedSwitchFinish: string;
  setSelectedSwitchFinish: (name: string) => void;
  selectedSwitchName:  string;
  setSelectedSwitchName: (name: string) => void; 
  switchNames: string[];
  availableSwitchFinishes: string[];  
  availableSwitchNames: string[];

  selectedBodyFinish: string;
  setSelectedBodyFinish: (name: string) => void;
  bodyNames: string[];
  selectedBodyName:  string;
  setSelectedBodyName: (name: string) => void;
  availableBodyFinishes: string[];
  availableBodyNames: string[];
  
  selectedPommelFinish: string;
  setSelectedPommelFinish: (name: string) => void;
  selectedPommelName:  string;
  setSelectedPommelName: (name: string) => void;
  pommelNames: string[];
  availablePommelFinishes: string[];
  availablePommelNames: string[];
};

function BuildSummary({
  setSelectedEmitterFinish,
  selectedEmitterFinish,
  availableEmitterFinishes,
  selectedEmitterName,
  setSelectedEmitterName,
  emitterNames,
  availableEmitterNames,

  setSelectedSwitchFinish,
  selectedSwitchFinish,
  availableSwitchFinishes,
  selectedSwitchName,
  setSelectedSwitchName,
  switchNames,
  availableSwitchNames,

  selectedBodyFinish,
  setSelectedBodyFinish,
  availableBodyFinishes,
  selectedBodyName,
  setSelectedBodyName,
  bodyNames,
  availableBodyNames,

  selectedPommelFinish,
  setSelectedPommelFinish,
  availablePommelFinishes,
  selectedPommelName,
  setSelectedPommelName,
  pommelNames,
  availablePommelNames,

}: BuildSummaryProps) {
  const findPrevName = (
    selectedName: string,
    availableNames: string[],
    setSelectedName: (name: string) => void
  ) => {
    const currentIndex = availableNames.findIndex((name) => name === selectedName);
    if (currentIndex === -1) return;

    const previousIndex = (currentIndex - 1 + availableNames.length) % availableNames.length;
    setSelectedName(availableNames[previousIndex]);
  };
  const findNextName = (
    selectedName: string,
    availableNames: string[],
    setSelectedName: (name: string) => void
  ) => {
    const currentIndex = availableNames.findIndex((name) => name === selectedName);
    if (currentIndex === -1) return;

    const nextIndex = (currentIndex + 1) % availableNames.length;
    setSelectedName(availableNames[nextIndex]);
  };

  const selectFinish = (
    selectedFinish: string,
    finishes: string[],
    setSelectedFinish: (name: string) => void,
  ) => {
    const currentFinish = finishes.findIndex(
      (finish) => finish === selectedFinish
    );

    const nextFinish = (currentFinish + 1) % finishes.length;

    setSelectedFinish(finishes[nextFinish]);
  };
  const alignPartNames = (
    nameToApply: string,
  ) => {
    if (emitterNames.includes(nameToApply)) {
      if (availableEmitterNames.includes(nameToApply)) {
      setSelectedEmitterName(nameToApply);
      } else {
        setSelectedEmitterFinish('standard');
        setSelectedEmitterName(nameToApply);
      }
    }
    if (switchNames.includes(nameToApply)) {
      if (availableSwitchNames.includes(nameToApply)) {
      setSelectedSwitchName(nameToApply);
      } else {
        setSelectedSwitchFinish('standard');
        setSelectedSwitchName(nameToApply);
      }
    }
    if (bodyNames.includes(nameToApply)) {
      if (availableBodyNames.includes(nameToApply)) {
      setSelectedBodyName(nameToApply);
      } else {
        setSelectedBodyFinish('standard');
        setSelectedBodyName(nameToApply);
      }
    }
    if (pommelNames.includes(nameToApply)) {
      if (availablePommelNames.includes(nameToApply)) {
      setSelectedPommelName(nameToApply);
      } else {
        setSelectedPommelFinish('standard');
        setSelectedPommelName(nameToApply);
      }
    }
  }

  const alignFinish = (
    finishToApply: string,
  ) => {
    if (availableEmitterFinishes.includes(finishToApply)) setSelectedEmitterFinish(finishToApply);
    if (availableSwitchFinishes.includes(finishToApply)) setSelectedSwitchFinish(finishToApply);
    if (availableBodyFinishes.includes(finishToApply)) setSelectedBodyFinish(finishToApply);
    if (availablePommelFinishes.includes(finishToApply)) setSelectedPommelFinish(finishToApply);
  }

  return (
    <div className="build-summary">
      <div className="build-summary__part">
        <div className="build-summary__nav-arrow build-summary__nav-arrow--previous">
          <button className="previous" onClick={() => findPrevName(selectedEmitterName, availableEmitterNames, setSelectedEmitterName)}></button>
        </div>
        <button className="set-name" onClick={() => alignPartNames(selectedEmitterName)}></button>
        <div className="build-summary__info">
          <span className="build-summary-name">{selectedEmitterName}</span>
          <div className="build-summary__finish">
            <button name="emitter-finish" className="build-summary__finish-button" onClick={() => selectFinish( selectedEmitterFinish, availableEmitterFinishes, setSelectedEmitterFinish )}><span className="build-summary__finish-name">{selectedEmitterFinish}</span><span className={`build-summary__finish-type ${selectedEmitterFinish}`}></span></button>
          </div>
        </div>
        <button className="set-name" onClick={() => alignFinish(selectedEmitterFinish)}></button>
        <div className="build-summary__nav-arrow build-summary__nav-arrow--next">
          <button className="previous" onClick={() => findNextName(selectedEmitterName, availableEmitterNames, setSelectedEmitterName)}></button>
        </div>
      </div>
      <div className="build-summary__part">
        <div className="build-summary__nav-arrow build-summary__nav-arrow--previous">
          <button className="previous" onClick={() => findPrevName(selectedSwitchName, availableSwitchNames, setSelectedSwitchName)}></button>
        </div>
        <button className="set-name" onClick={() => alignPartNames(selectedSwitchName)}></button>
        <div className="build-summary__info">
          <span className="build-summary-name">{selectedSwitchName}</span>
          <div className="build-summary__finish">
            <button name="switch-finish" className="build-summary__finish-button" onClick={() => selectFinish( selectedSwitchFinish, availableSwitchFinishes, setSelectedSwitchFinish )}><span className="build-summary__finish-name">{selectedSwitchFinish}</span><span className={`build-summary__finish-type ${selectedSwitchFinish}`}></span></button>
          </div>
        </div>
        <button className="set-name" onClick={() => alignFinish(selectedSwitchFinish)}></button>
        <div className="build-summary__nav-arrow build-summary__nav-arrow--next">
          <button className="previous" onClick={() => findNextName(selectedSwitchName, availableSwitchNames, setSelectedSwitchName)}></button>
        </div>
      </div>
      <div className="build-summary__part">
        <div className="build-summary__nav-arrow build-summary__nav-arrow--previous">
          <button className="previous" onClick={() => findPrevName(selectedBodyName, availableBodyNames, setSelectedBodyName)}></button>
        </div>
        <button className="set-name" onClick={() => alignPartNames(selectedBodyName)}></button>
        <div className="build-summary__info">
          <span className="build-summary-name">{selectedBodyName}</span>
          <div className="build-summary__finish">
            <button name="body-finish" className="build-summary__finish-button" onClick={() => selectFinish( selectedBodyFinish, availableBodyFinishes, setSelectedBodyFinish )}><span className="build-summary__finish-name">{selectedBodyFinish}</span><span className={`build-summary__finish-type ${selectedBodyFinish}`}></span></button>
          </div>
        </div>
        <button className="set-name" onClick={() => alignFinish(selectedBodyFinish)}></button>
        <div className="build-summary__nav-arrow build-summary__nav-arrow--next">
          <button className="previous" onClick={() => findNextName(selectedBodyName, availableBodyNames, setSelectedBodyName)}></button>
        </div>
      </div>
      <div className="build-summary__part">
        <div className="build-summary__nav-arrow build-summary__nav-arrow--previous">
          <button className="previous" onClick={() => findPrevName(selectedPommelName, availablePommelNames, setSelectedPommelName)}></button>
        </div>
        <button className="set-name" onClick={() => alignPartNames(selectedPommelName)}></button>
        <div className="build-summary__info">
          <span className="build-summary-name">{selectedPommelName}</span>
          <div className="build-summary__finish">
            <button name="pommel-finish" className="build-summary__finish-button" onClick={() => selectFinish( selectedPommelFinish, availablePommelFinishes, setSelectedPommelFinish )}><span className="build-summary__finish-name">{selectedPommelFinish}</span><span className={`build-summary__finish-type ${selectedPommelFinish}`}></span></button>
          </div>
        </div>
        <button className="set-name" onClick={() => alignFinish(selectedPommelFinish)}></button>
        <div className="build-summary__nav-arrow build-summary__nav-arrow--next">
          <button className="previous" onClick={() => findNextName(selectedPommelName, availablePommelNames, setSelectedPommelName)}></button>
        </div>
      </div>
    </div>
  );
}

export default BuildSummary;