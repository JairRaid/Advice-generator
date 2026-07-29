import "./App.css";
import AdviceCard from "./components/AdviceCard";

const App = () => {
  return (
    <>
      <main className="main-content">
        <h1 className="sr-only">Advice Generator</h1>
        <AdviceCard />
      </main>
    </>
  );
};

export default App;
