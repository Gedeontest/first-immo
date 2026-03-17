import Link from "next/link";

export default function HomePage() {
  const biensVedettes = [
    {
      id: 1,
      titre: "Villa moderne",
      prix: "85 000 000 FCFA",
      lieu: "Lomé, Togo",
      type: "Maison",
      image:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 2,
      titre: "Appartement haut standing",
      prix: "42 000 000 FCFA",
      lieu: "Cotonou, Bénin",
      type: "Appartement",
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 3,
      titre: "Terrain constructible",
      prix: "18 000 000 FCFA",
      lieu: "Tsévié, Togo",
      type: "Terrain",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <main>
      <section
        style={{
          minHeight: "88vh",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="container" style={{ paddingTop: "60px", paddingBottom: "60px" }}>
          <div style={{ maxWidth: "780px", color: "#fff" }}>
            <h1
              style={{
                fontSize: "56px",
                lineHeight: "1.15",
                marginTop: 0,
                marginBottom: "18px",
              }}
            >
              Retrouvez facilement votre bien immobilier avec nous
            </h1>

            <p
              style={{
                fontSize: "20px",
                lineHeight: "1.8",
                color: "#f3f4f6",
                marginBottom: "30px",
              }}
            >
              FIRST IMMO vous accompagne pour l’achat, la location et la
              vérification de maisons, appartements et terrains, avec une
              approche plus simple, plus fiable et plus moderne.
            </p>

            <div
              style={{
                display: "flex",
                gap: "15px",
                flexWrap: "wrap",
              }}
            >
              <Link href="/acheter" className="secondary-btn">
                Acheter un bien
              </Link>

              <Link href="/louer" className="outline-btn">
                Louer un bien
              </Link>

              <Link
                href="/verifier"
                style={{
                  display: "inline-block",
                  background: "#fff",
                  color: "#111",
                  textDecoration: "none",
                  padding: "12px 18px",
                  borderRadius: "10px",
                  fontWeight: 700,
                }}
              >
                Vérifier un bien
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="page-hero-center">
          <h2 className="section-title">Pourquoi choisir FIRST IMMO ?</h2>
          <p className="section-subtitle">
            Une plateforme pensée pour faciliter la recherche, la location,
            l’achat et la vérification immobilière.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "25px",
          }}
        >
          <div className="card">
            <div className="card-body">
              <h3 style={{ marginTop: 0 }}>Biens variés</h3>
              <p style={{ color: "var(--muted)", lineHeight: "1.8", marginBottom: 0 }}>
                Maisons, appartements, terrains, bureaux et autres opportunités
                immobilières adaptées à plusieurs profils.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <h3 style={{ marginTop: 0 }}>Expérience simple</h3>
              <p style={{ color: "var(--muted)", lineHeight: "1.8", marginBottom: 0 }}>
                Navigation claire, catégories utiles et approche centrée sur la
                simplicité pour l’utilisateur.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <h3 style={{ marginTop: 0 }}>Confiance renforcée</h3>
              <p style={{ color: "var(--muted)", lineHeight: "1.8", marginBottom: 0 }}>
                Module de vérification de biens pour limiter les risques
                d’arnaque et sécuriser les décisions importantes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="page-hero-center">
          <h2 className="section-title">Biens en vedette</h2>
          <p className="section-subtitle">
            Une sélection mise en avant pour aider les visiteurs à découvrir
            rapidement des opportunités intéressantes.
          </p>
        </div>

        <div className="grid-cards">
          {biensVedettes.map((bien) => (
            <div key={bien.id} className="card">
              <img
                src={bien.image}
                alt={bien.titre}
                style={{
                  width: "100%",
                  height: "240px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">
                <span className="badge">{bien.type}</span>

                <h3 style={{ fontSize: "22px", marginBottom: "8px" }}>
                  {bien.titre}
                </h3>

                <p style={{ color: "var(--muted)", marginBottom: "8px" }}>
                  {bien.lieu}
                </p>

                <p className="price-text">{bien.prix}</p>

                <Link
                  href={`/acheter/${bien.id}`}
                  className="primary-btn"
                  style={{ marginTop: "12px" }}
                >
                  Voir le bien
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        className="dark-section"
        style={{
          marginTop: "30px",
        }}
      >
        <div className="container" style={{ textAlign: "center" }}>
          <h2
            style={{
              fontSize: "38px",
              marginTop: 0,
              marginBottom: "15px",
            }}
          >
            Prêt à trouver votre prochain bien ?
          </h2>

          <p
            style={{
              fontSize: "18px",
              color: "#d1d5db",
              maxWidth: "760px",
              margin: "0 auto 25px auto",
              lineHeight: "1.8",
            }}
          >
            Explorez nos offres, faites vérifier un bien ou contactez notre
            équipe pour avancer plus vite dans votre projet immobilier.
          </p>

          <div
            style={{
              display: "flex",
              gap: "15px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link href="/acheter" className="secondary-btn">
              Explorer les biens
            </Link>

            <Link href="/contact" className="outline-btn">
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}