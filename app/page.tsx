"use client";
import Form from "./ui/form";
import ResultsContainer from "./ui/results-container";
import { ResultsSectionTypes } from "./lib/definitions";
import { useState } from "react";
import { performAlgorithm } from "./lib/scheduleAlgorithm";
import { getProcessesAndTable } from "./lib/helperfunctions";
import GitHubIcon from "./ui/github-Icon";

export default function Page() {
  // key to reset the animation
  const [animationKey, setAnimationKey] = useState(0);
  // initial values for the results
  const initialResultsState: ResultsSectionTypes = {
    ganttChartData: [],
    processTableData: [],
    totalAverages: {},
  };
  const [results, setResults] =
    useState<ResultsSectionTypes>(initialResultsState);
  // Store the last used time quantum and algorithm for dashboard display
  const [lastTimeQuantum, setLastTimeQuantum] = useState<number | undefined>(undefined);
  const [lastAlgo, setLastAlgo] = useState<string>("");

  // generate results after the inputs are set
  function generate(
    arrivalValues: number[],
    burstValues: number[],
    priorityValues: number[] | undefined,
    timeSlice: number | undefined,
    algoName: string,
    isPreemptive: boolean
  ) {
    // Log for debugging
    console.log('Algorithm:', algoName, 'Time Quantum:', timeSlice);
    if ((algoName === 'rr' || algoName === 'hybrid') && (typeof timeSlice !== 'number' || isNaN(timeSlice) || timeSlice <= 0)) {
      alert('A valid positive time quantum/time slice is required for this algorithm.');
      return;
    }
    // Get the processes and dictionary
    const { processArray, processTableResults } = getProcessesAndTable(
      arrivalValues,
      burstValues,
      priorityValues
    );
    // perform the algorithm and get the results
    const { gantt, totalAverages } = performAlgorithm(
      processArray,
      processTableResults,
      algoName,
      timeSlice,
      isPreemptive
    );
    // set the results
    setResults({
      ganttChartData: gantt,
      processTableData: processTableResults,
      totalAverages: totalAverages,
    });
    // Store the last used time quantum and algorithm
    setLastTimeQuantum(timeSlice);
    setLastAlgo(algoName);
    // reset the css animation
    setAnimationKey((prevKey) => prevKey + 1);
  }

  return (
    <div className="flex flex-col items-center px-4 pb-10">
      {/* github icon */}
      <GitHubIcon />
      {/* gradient */}
      <div id="small-gradient" />
      <main className="max-w-[48rem] w-full">
        {/* form inputs */}
        <Form generate={generate} setResults={setResults} />
        {/* Show time quantum box if RR or Hybrid and time quantum is set */}
        {(lastAlgo === "rr" || lastAlgo === "hybrid") && lastTimeQuantum !== undefined && (
          <div className="my-4 p-4 bg-indigo-50 border border-indigo-200 rounded text-base text-indigo-700 font-semibold max-w-[20rem] mx-auto text-center shadow">
            Time Quantum in use: <span className="font-bold text-indigo-900">{lastTimeQuantum}</span>
          </div>
        )}
        {/* show results if the gantt chart data is not empty */}
        {results.ganttChartData.length > 0 && (
          <ResultsContainer results={results} animationKey={animationKey} />
        )}
      </main>
    </div>
  );
}
