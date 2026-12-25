import type { LignePanier, Produit } from "./types.ts";

export function quantiteDans(panier: LignePanier[], idProduit: number): number {
  const ligne = panier.find((l) => l.produit.id === idProduit);
  return ligne ? ligne.quantite : 0;
}

export function ajouterAuPanier(panier: LignePanier[], produit: Produit): LignePanier[] {
  const quantite = quantiteDans(panier, produit.id);

  if (quantite >= produit.stock) {
    return panier;
  }

  if (quantite === 0) {
    return [...panier, { produit, quantite: 1 }];
  }

  return panier.map((ligne) =>
    ligne.produit.id === produit.id
      ? { ...ligne, quantite: ligne.quantite + 1 }
      : ligne
  );
}

export function retirerDuPanier(panier: LignePanier[], id: number): LignePanier[] {
  return panier.filter((ligne) => ligne.produit.id !== id);
}

export function nombreArticles(panier: LignePanier[]): number {
  return panier.reduce((somme, ligne) => somme + ligne.quantite, 0);
}

export function totalPanier(panier: LignePanier[]): number {
  return panier.reduce((somme, ligne) => somme + ligne.produit.prix * ligne.quantite, 0);
}
export function changerQuantite(panier: LignePanier[], idProduit: number, ecart: number): LignePanier[] {
  return panier
    .map((ligne) =>
      ligne.produit.id === idProduit
        ? { ...ligne, quantite: Math.min(ligne.quantite + ecart, ligne.produit.stock) }
        : ligne
    )
    .filter((ligne) => ligne.quantite > 0);
}