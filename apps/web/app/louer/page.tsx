"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Bien = {
  id: number;
  titre: string;
  prix: number;
  prixLabel: string;
  lieu: string;
  type: string;
  chambres: number;
  surface: number;
  image: string;
};

export default function LouerPage() {
  const biens: Bien[] = [
    {
      id: 1,
      titre: "Appartement meublé",
      prix: 350000,
      prixLabel: "350 000 FCFA / mois",
      lieu: "Lomé",
      type: "Appartement",
      chambres: 2,
      surface: 95,
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 2,
      titre: "Maison moderne à louer",
      prix: 700000,
      prixLabel: "700 000 FCFA / mois",
      lieu: "Cotonou",
      type: "Maison",
      chambres: 4,
      surface: 220,
      image:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 3,
      titre: "Studio pratique",
      prix: 150000,
      prixLabel: "150 000 FCFA / mois",
      lieu: "Kara",
      type: "Studio",
      chambres: 1,
      surface: 35,
      image:
        "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 4,
      titre: "Bureau professionnel",
      prix: 500000,
      prixLabel: "500 000 FCFA / mois",
      lieu: "Abidjan",
      type: "Bureau",
      chambres: 0,
      surface: 140,
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 5,
      titre: "Appartement familial",
      prix: 420000,
      prixLabel: "420 000 FCFA / mois",
      lieu: "Aneho",
      type: "Appartement",
      chambres: 3,
      surface: 120,
      image:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 6,
      titre: "Maison avec cour",
      prix: 650000,
      prixLabel: "650 000 FCFA / mois",
      lieu: "Lomé",
      type: "Maison",
      chambres: 4,
      surface: 210,
      image:
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  const categories = ["Tous", "Maison", "Appartement", "Studio", "Bureau"];
  const villes = ["Toutes", ...Array.from(new Set(biens.map((bien) => bien.lieu)))];
  const chambresOptions = ["Toutes", "1", "2", "3", "4+"];

  const [categorieActive, setCategorieActive] = useState("Tous");
  const [villeActive, setVilleActive] = useState("Toutes");
  const [prixMin, setPrixMin] = useState("");
  const [prixMax, setPrixMax] = useState("");
  const [chambres, setChambres] = useState("Toutes");
  const [surfaceMin, setSurfaceMin] = useState("");
  const [triPrix, setTriPrix] = useState("defaut");
  const [motCle, setMotCle] = useState("");

  const biensFiltres = useMemo(() => {
    let resultats = biens.filter((bien) => {
      const filtreCategorie =
        categorieActive === "Tous" || bien.type === categorieActive;

      const filtreVille =
        villeActive === "Toutes" || bien.lieu === villeActive;

      const filtrePrixMin =
        prixMin.trim() === "" || bien.prix >= Number(prixMin);

      const filtrePrixMax =
        prixMax.trim() === "" || bien.prix <= Number(prixMax);

      const filtreSurface =
        surfaceMin.trim() === "" || bien.surface >= Number(surfaceMin);

      const filtreChambres =
        chambres === "Toutes" ||
        (chambres === "4+" ? bien.chambres >= 4 : bien.chambres === Number(chambres));

      const filtreMotCle =
        motCle.trim() === "" ||
        bien.titre.toLowerCase().includes(motCle.toLowerCase()) ||
        bien.lieu.toLowerCase().includes(motCle.toLowerCase()) ||
        bien.type.toLowerCase().includes(motCle.toLowerCase());

      return (
        filtreCategorie &&
        filtreVille &&
        filtrePrixMin &&
        filtrePrixMax &&
        filtreSurface &&
        filtreChambres &&
        filtreMotCle
      );
    });

    if (triPrix === "croissant") {
      resultats = [...resultats].sort((a, b) => a.prix - b.prix);
    } else if (triPrix === "decroissant") {
      resultats = [...resultats].sort((a, b) => b.prix - a.prix);
    }

    return resultats;
  }, [
    biens,
    categorieActive,
    villeActive,
    prixMin,
    prixMax,
    chambres,
    surfaceMin,
    triPrix,
    motCle,
  ]);

  const nombreFiltresActifs = [
    categorieActive !== "Tous",
    villeActive !== "Toutes",
    prixMin.trim() !== "",
    prixMax.trim() !== "",
    chambres !== "Toutes",
    surfaceMin.trim() !== "",
    triPrix !== "defaut",
    motCle.trim() !== "",
  ].filter(Boolean).length;

  const reinitialiserFiltres = () => {
    setCategorieActive("Tous");
    setVilleActive("Toutes");
    setPrixMin("");
    setPrixMax("");
    setChambres("Toutes");
    setSurfaceMin("");
    setTriPrix("defaut");
    setMotCle("");
  };

  return (
    <main>
      <section className="container">
        <div className="page-hero-center">
          <h1 className="page-title">Louer un bien</h1>
          <p className="page-subtitle">
            Retrouvez facilement le bien à louer qui vous convient
          </p>
        </div>

        <div className="card" style={{ marginBottom: "25px" }}>
          <div className="card-body">
            <div style={{ marginBottom: "18px" }}>
              <input
                type="text"
                className="form-control"
                placeholder="Rechercher par titre, ville ou type de bien"
                value={motCle}
                onChange={(e) => setMotCle(e.target.value)}
              />
            </div>

            <div className="filter-row" style={{ marginBottom: "22px" }}>
              {categories.map((categorie) => {
                const estActive = categorieActive === categorie;

                return (
                  <button
                    key={categorie}
                    onClick={() => setCategorieActive(categorie)}
                    className={`filter-btn ${estActive ? "active" : ""}`}
                  >
                    {categorie}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "16px",
              }}
            >
              <select
                className="form-control"
                value={villeActive}
                onChange={(e) => setVilleActive(e.target.value)}
              >
                {villes.map((ville) => (
                  <option key={ville} value={ville}>
                    {ville}
                  </option>
                ))}
              </select>

              <input
                type="number"
                className="form-control"
                placeholder="Loyer minimum en FCFA"
                value={prixMin}
                onChange={(e) => setPrixMin(e.target.value)}
              />

              <input
                type="number"
                className="form-control"
                placeholder="Loyer maximum en FCFA"
                value={prixMax}
                onChange={(e) => setPrixMax(e.target.value)}
              />

              <select
                className="form-control"
                value={chambres}
                onChange={(e) => setChambres(e.target.value)}
              >
                {chambresOptions.map((option) => (
                  <option key={option} value={option}>
                    {option === "Toutes" ? "Toutes les chambres" : `${option} chambre(s)`}
                  </option>
                ))}
              </select>

              <input
                type="number"
                className="form-control"
                placeholder="Surface minimum (m²)"
                value={surfaceMin}
                onChange={(e) => setSurfaceMin(e.target.value)}
              />

              <select
                className="form-control"
                value={triPrix}
                onChange={(e) => setTriPrix(e.target.value)}
              >
                <option value="defaut">Tri par défaut</option>
                <option value="croissant">Prix croissant</option>
                <option value="decroissant">Prix décroissant</option>
              </select>
            </div>

            <div
              style={{
                marginTop: "18px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  color: "var(--muted)",
                  fontSize: "15px",
                }}
              >
                {nombreFiltresActifs} filtre(s) actif(s)
              </div>

              <button className="primary-btn" onClick={reinitialiserFiltres}>
                Réinitialiser les filtres
              </button>
            </div>
          </div>
        </div>

        <div className="count-text">
          {biensFiltres.length} bien(s) trouvé(s)
        </div>

        {biensFiltres.length === 0 ? (
          <div className="card">
            <div className="card-body" style={{ textAlign: "center" }}>
              <h3 style={{ marginTop: 0, marginBottom: "10px" }}>
                Aucun bien trouvé
              </h3>
              <p style={{ color: "var(--muted)", lineHeight: "1.8", marginBottom: "18px" }}>
                Essaie de modifier les filtres, d’élargir la ville choisie ou
                d’augmenter la fourchette de loyer.
              </p>
              <button className="primary-btn" onClick={reinitialiserFiltres}>
                Réinitialiser
              </button>
            </div>
          </div>
        ) : (
          <div className="grid-cards">
            {biensFiltres.map((bien) => (
              <div key={bien.id} className="card">
                <img
                  src={bien.image}
                  alt={bien.titre}
                  style={{
                    width: "100%",
                    height: "220px",
                    objectFit: "cover",
                  }}
                />

                <div className="card-body">
                  <span className="badge">{bien.type}</span>

                  <h2 style={{ fontSize: "22px", marginBottom: "8px" }}>
                    {bien.titre}
                  </h2>

                  <p style={{ color: "var(--muted)", marginBottom: "8px" }}>
                    {bien.lieu}
                  </p>

                  <p style={{ color: "var(--muted)", marginBottom: "8px" }}>
                    {bien.chambres > 0 ? `${bien.chambres} chambre(s)` : "Usage pro"} • {bien.surface} m²
                  </p>

                  <p className="price-text">{bien.prixLabel}</p>

                  <Link
                    href="/contact"
                    className="primary-btn"
                    style={{ marginTop: "12px" }}
                  >
                    Je suis intéressé
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}