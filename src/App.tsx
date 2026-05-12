import "./App.css";
import BriefsCard from "./components/BriefsCard";

function App() {
  return (
    <main>
      <h1 className="main-title">Briefs</h1>
      <a href="#">Mes briefs</a>
      <section className="briefs-container">
        <BriefsCard
          title="Projet WishMeGift"
          description="Vous allez mettre en pratique vos connaissances Angular ou React dans un projet de groupe"
        />
        <BriefsCard
          title="React 1 - Les composants"
          description="Découvre l'utilisation des composants d'interface avec la bibliothèque React."
        />
        <BriefsCard
          title="Angular 1 - Les composants"
          description="Découvre l'utilisation des composants d'interface avec le framework Angular."
        />
      </section>
    </main>
  );
}

export default App;
