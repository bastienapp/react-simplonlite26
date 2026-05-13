import "./App.css";
import BriefsCard from "./components/BriefsCard";
import { findAll as findAllBriefs } from "./services/briefsService";

function App() {
  // la bonne pratique serait d'utiliser un state et un useEffect
  const briefsList = findAllBriefs();

  return (
    <main>
      <h1 className="main-title">Briefs</h1>
      <a href="#">Mes briefs</a>
      <section className="briefs-container">
        {briefsList.map((eachBrief) => (
          <BriefsCard
            key={eachBrief.id}
            title={eachBrief.title}
            description={eachBrief.description}
            image={eachBrief.image}
          />
        ))}
      </section>
    </main>
  );
}

export default App;
