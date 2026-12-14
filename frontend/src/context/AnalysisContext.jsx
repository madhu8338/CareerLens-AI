
import { createContext, useContext, useState } from "react";

const AnalysisContext = createContext(null);

export function AnalysisProvider({ children }) {

  const [analysis, setAnalysis] = useState(null);

  function clearAnalysis() {
    setAnalysis(null);
  }

  return (
    <AnalysisContext.Provider
      value={{
        analysis,
        setAnalysis,
        clearAnalysis
      }}
    >
      {children}
    </AnalysisContext.Provider>
  );
}

export function useAnalysis() {

  const context = useContext(AnalysisContext);

  if (!context) {
    throw new Error(
      "useAnalysis must be used inside AnalysisProvider"
    );
  }

  return context;
}
