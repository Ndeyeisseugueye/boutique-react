import { CarteProduit } from "./CarteProduit.tsx";
import type { Produit } from "../types.ts";

type CatalogueProps = { produits: Produit[] };

export function Catalogue({ produits }: CatalogueProps) {
  if (produits.length === 0) {
    return <p>Aucun produit ne correspond à votre recherche.</p>;
  }

  return (
    <div className="grille">
      {produits.map((produit) => (
        <CarteProduit key={produit.id} produit={produit} />
      ))}
    </div>
  );
}