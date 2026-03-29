import { Header } from "./components/Header";
import { Landing } from "./components/landing";
import { Herro } from "./components/Herro";
function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Herro />
        <Landing />
      </main>
    </div>
  );
}

export default App;
