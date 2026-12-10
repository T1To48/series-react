import { useState } from "react";
import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";
import { platform, series } from "./data/series.js";

function App() {
  const [onlyRunning, setOnlyRunning] = useState(false);
  const [sortByYear, setSortByYear] = useState(false);

  let shownSeries = series;
  if (onlyRunning) {
    shownSeries = shownSeries.filter(item => !item.ended);
  }
  if (sortByYear) {
    shownSeries = [...shownSeries].sort((a, b) => a.startYear - b.startYear);
  }

  function toggleRunning() {
    setOnlyRunning(!onlyRunning);
  }

  function toggleSort() {
    setSortByYear(!sortByYear);
  }

  return (
    <>
      <Header platform={platform} count={series.length} />
      <main className="page">
        <div className="toolbar">
          <button
            className={onlyRunning ? "btn btn--active" : "btn"}
            onClick={toggleRunning}
          >
            רק סדרות משודרות
          </button>
          <button
            className={sortByYear ? "btn btn--active" : "btn"}
            onClick={toggleSort}
          >
            מיון לפי שנה
          </button>
        </div>
        <h2 className="page__title">הסדרות ({shownSeries.length})</h2>
        <SeriesList series={shownSeries} />
      </main>
    </>
  );
}

export default App;
