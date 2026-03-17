import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ minHeight: "100vh" }}>
      {/* HERO */}
      <section
        style={{
          minHeight: "85vh",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "40px 20px",
        }}
      >
        <div style={{ maxWidth: "850px", color: "#fff" }}>
          <h1
            style={{
              fontSize: "52px",
              marginBottom: "20px",
              lineHeight: "1.2",
            }}
          >
            Retrouvez facilement votre bien immobilier avec nous
          </h1>

          <p
            style={{
              fontSize: "20px",
              marginBottom: "30px",
              lineHeight: "1.6",
            }}
          >
            FIRST IMMO vous accompagne pour l’achat, la location et la
            vérification de maisons, appartements et terrains.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "15px",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/acheter"
              style={{
                background: "#f59e0b",
                color: "#fff",
                textDecoration: "none",
                padding: "14px 24px",
                borderRadius: "10px",
                fontWeight: "bold",
              }}
            >
              Acheter un bien
            </Link>

            <Link
              href="/louer"
              style={{
                background: "#111",
                color: "#fff",
                textDecoration: "none",
                padding: "14px 24px",
                borderRadius: "10px",
                fontWeight: "bold",
                border: "1px solid #fff",
              }}
            >
              Louer un bien
            </Link>

            <Link
              href="/verifier"
              style={{
                background: "#fff",
                color: "#111",
                textDecoration: "none",
                padding: "14px 24px",
                borderRadius: "10px",
                fontWeight: "bold",
              }}
            >
              Vérifier un bien
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "70px 30px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "36px",
            marginBottom: "15px",
          }}
        >
          Nos services
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            fontSize: "18px",
            maxWidth: "700px",
            margin: "0 auto 40px",
          }}
        >
          Nous vous aidons à trouver et sécuriser le bien adapté à vos besoins et
          à votre budget.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "25px",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "16px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ marginBottom: "12px" }}>Achat de biens</h3>
            <p style={{ color: "#555", lineHeight: "1.7" }}>
              Trouvez des maisons, appartements et terrains disponibles à la
              vente.
            </p>
          </div>

          <div
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "16px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ marginBottom: "12px" }}>Location de biens</h3>
            <p style={{ color: "#555", lineHeight: "1.7" }}>
              Découvrez des logements adaptés à vos besoins en location.
            </p>
          </div>

          <div
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "16px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ marginBottom: "12px" }}>Vérification</h3>
            <p style={{ color: "#555", lineHeight: "1.7" }}>
              Vérifiez un bien ou un vendeur pour éviter les arnaques et sécuriser
              vos transactions.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          background: "#111",
          color: "#fff",
          padding: "70px 30px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "36px", marginBottom: "15px" }}>
          Prêt à trouver votre prochain bien ?
        </h2>

        <p style={{ fontSize: "18px", marginBottom: "25px", color: "#ddd" }}>
          Explorez nos offres et contactez FIRST IMMO dès aujourd’hui.
        </p>

        <Link
          href="/contact"
          style={{
            background: "#f59e0b",
            color: "#fff",
            textDecoration: "none",
            padding: "14px 24px",
            borderRadius: "10px",
            fontWeight: "bold",
          }}
        >
          Nous contacter
        </Link>
      </section>
    </main>
  );
}