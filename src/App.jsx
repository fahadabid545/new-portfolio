import { useState } from 'react';
import PersonaGate from './components/PersonaGate.jsx';
import EngineerPage from './components/EngineerPage.jsx';
import ResearcherPage from './components/ResearcherPage.jsx';

export default function App() {
  const [persona, setPersona] = useState(null);

  if (!persona) return <PersonaGate onSelect={setPersona} />;
  if (persona === 'engineer')
    return (
      <EngineerPage
        onSwitch={() => setPersona('researcher')}
        onHome={() => setPersona(null)}
      />
    );
  return (
    <ResearcherPage
      onSwitch={() => setPersona('engineer')}
      onHome={() => setPersona(null)}
    />
  );
}
