import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { Panier } from "./components/Panier";
import { catalogue } from "./catalogue";
import type { Produit, LignePanier } from "./types";
import { ajouterAuPanier, retirerDuPanier, nombreArticles } from "./panier";
import { BarreFiltres } from "./components/BarreFiltres";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");     
  const [categorie, setCategorie] = useState("toutes");  

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }

  const texte = recherche.trim().toLowerCase();
  const produitsAffiches = catalogue.filter((p) => {
    const bonneCategorie = categorie === "toutes" || p.categorie === categorie;
    const bonNom = p.nom.toLowerCase().includes(texte);
    return bonneCategorie && bonNom;
  });

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <BarreFiltres
  recherche={recherche}
  categorie={categorie}
  onRechercheChange={setRecherche}
  onCategorieChange={setCategorie}
/>
          <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;