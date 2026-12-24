import { formatPrix } from "../outils.ts";
import { totalPanier } from "../panier.ts";
import type { LignePanier } from "../types.ts";

type PanierProps = {
  lignes: LignePanier[];
  onRetirer: (idProduit: number) => void;
};

export function Panier({ lignes, onRetirer }: PanierProps) {
  return (
    <aside className="panier">
      <h2>Mon panier</h2>
      {lignes.length === 0 && <p>Votre panier est vide.</p>}
      <ul>
        {lignes.map((ligne) => (
          <li key={ligne.produit.id}>
            {ligne.quantite} x {ligne.produit.nom} : {formatPrix(ligne.produit.prix * ligne.quantite)}
            <button type="button" onClick={() => onRetirer(ligne.produit.id)}>
              Retirer
            </button>
          </li>
        ))}
      </ul>
      <p className="total">
        Total : <strong>{formatPrix(totalPanier(lignes))}</strong>
      </p>
    </aside>
  );
}