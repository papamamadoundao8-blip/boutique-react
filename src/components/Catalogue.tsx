import type { Produit } from "../types";
import { CarteProduit } from "./CarteProduit";
type CatlogueProps={
    produits:Produit[]
    onAjouter: (produit: Produit) => void;
}
export function Catalogue({produits,onAjouter}:CatlogueProps){
    if (produits.length === 0) {
        return <p>Aucun produit ne correspond à votre recherche.</p>
    }
    else{
        return <div className="grille">
            {produits.map((p)=>(<CarteProduit key={p.id} produit={p} onAjouter={onAjouter}/>))}
        </div>
    }
}