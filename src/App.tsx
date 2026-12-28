import { Entete } from "./components/Entete";
import { Catalogue } from "./components/Catalogue";
import { catalogue } from "./catalogue";
import { useState } from "react";
import type { Produit, LignePanier } from "./types";
import { ajouterAuPanier, nombreArticles } from "./panier";
function App() {
    const [panier,setPanier]= useState<LignePanier[]>([])
    function ajouter(produit:Produit):void{
        setPanier(ajouterAuPanier(panier, produit));
    }
 return (
    <>
<Entete nombreArticles={nombreArticles(panier)} />
 <main className="page">
 <section>
<Catalogue produits={catalogue} onAjouter={ajouter} />
 </section>
 <aside className="panier">
 <h2>Mon panier</h2>
 </aside>
 </main>
 
</>
    
 );   
}

export default App;
