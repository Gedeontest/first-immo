"use client";

import { useState } from "react";

export default function VerifierPage() {
  const [paiementEffectue, setPaiementEffectue] = useState(false);

  return (
    <main style={{ minHeight: "100vh" }}>
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "60px 30px" }}>
        <div style={{ textAlign: "center", marginBottom: "35px" }}>
          <h1
            style={{
              fontSize: "42px",
              marginBottom: "12px",
              color: "#111",
            }}
          >
            Vérifier un bien
          </h1>

          <p
            style={{
              fontSize: "18px",
              color: "#555",
              lineHeight: "1.7",
              maxWidth: "760px",
              margin: "0 auto",
            }}
          >
            Soumettez les informations du bien à vérifier. Après paiement, notre
            équipe procède à la vérification et vous contacte par e-mail ou par
            téléphone avec le résultat.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "25px",
            alignItems: "start",
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "18px",
              padding: "30px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
            }}
          >
            <h2 style={{ fontSize: "26px", marginBottom: "10px", color: "#111" }}>
              Demande de vérification
            </h2>

            <p
              style={{
                color: "#666",
                marginBottom: "25px",
                lineHeight: "1.7",
              }}
            >
              Remplissez le formulaire ci-dessous pour lancer votre demande.
            </p>

            <form style={{ display: "grid", gap: "16px" }}>
              <input
                type="text"
                placeholder="Référence du bien"
                style={inputStyle}
              />

              <input
                type="text"
                placeholder="Ville"
                style={inputStyle}
              />

              <input
                type="text"
                placeholder="Nom du vendeur ou de l'agence"
                style={inputStyle}
              />

              <textarea
                placeholder="Informations complémentaires"
                rows={5}
                style={textareaStyle}
              />

              <input
                type="email"
                placeholder="Votre adresse e-mail"
                style={inputStyle}
              />

              <input
                type="tel"
                placeholder="Votre numéro de téléphone"
                style={inputStyle}
              />
            </form>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: "18px",
              padding: "30px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
            }}
          >
            <h2 style={{ fontSize: "26px", marginBottom: "10px", color: "#111" }}>
              Paiement de la vérification
            </h2>

            <p
              style={{
                color: "#666",
                marginBottom: "20px",
                lineHeight: "1.7",
              }}
            >
              Le paiement valide votre demande et permet à notre équipe de
              procéder à la vérification du bien.
            </p>

            <div
              style={{
                background: "#f8fafc",
                border: "1px solid #e5e7eb",
                borderRadius: "14px",
                padding: "20px",
                marginBottom: "20px",
              }}
            >
              <p style={{ margin: "0 0 10px 0", color: "#555" }}>
                Service choisi
              </p>
              <p style={{ margin: "0 0 15px 0", fontWeight: "bold", fontSize: "18px" }}>
                Vérification standard de bien
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderTop: "1px solid #e5e7eb",
                  paddingTop: "15px",
                  marginTop: "15px",
                }}
              >
                <span style={{ color: "#555" }}>Montant</span>
                <span
                  style={{
                    fontWeight: "bold",
                    fontSize: "24px",
                    color: "#d97706",
                  }}
                >
                  5 000 FCFA
                </span>
              </div>
            </div>

            <div
              style={{
                background: "#fff7ed",
                border: "1px solid #fdba74",
                color: "#9a3412",
                borderRadius: "12px",
                padding: "14px",
                marginBottom: "20px",
                lineHeight: "1.6",
                fontSize: "15px",
              }}
            >
              Front-end uniquement pour le moment : le paiement affiché ici est
              une simulation visuelle. La vraie connexion au paiement sera faite
              au moment du back-end.
            </div>

            {!paiementEffectue ? (
              <button
                onClick={() => setPaiementEffectue(true)}
                style={{
                  width: "100%",
                  padding: "15px",
                  background: "#111",
                  color: "#fff",
                  border: "none",
                  borderRadius: "12px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold",
                }}
              >
                Payer maintenant
              </button>
            ) : (
              <div
                style={{
                  background: "#ecfdf5",
                  border: "1px solid #86efac",
                  borderRadius: "14px",
                  padding: "18px",
                  color: "#166534",
                  lineHeight: "1.7",
                }}
              >
                <strong>Paiement simulé avec succès.</strong>
                <br />
                Votre demande de vérification a été enregistrée.
                <br />
                Après traitement, FIRST IMMO vous enverra le résultat par e-mail
                ou vous contactera directement sur votre numéro de téléphone.
              </div>
            )}

            <div
              style={{
                marginTop: "22px",
                display: "grid",
                gap: "12px",
              }}
            >
              <div
                style={{
                  background: "#f9fafb",
                  borderRadius: "12px",
                  padding: "14px",
                  border: "1px solid #e5e7eb",
                }}
              >
                <strong>Délai estimatif :</strong> 24h à 72h
              </div>

              <div
                style={{
                  background: "#f9fafb",
                  borderRadius: "12px",
                  padding: "14px",
                  border: "1px solid #e5e7eb",
                }}
              >
                <strong>Mode de retour :</strong> e-mail ou appel téléphonique
              </div>

              <div
                style={{
                  background: "#f9fafb",
                  borderRadius: "12px",
                  padding: "14px",
                  border: "1px solid #e5e7eb",
                }}
              >
                <strong>Objectif :</strong> renforcer la confiance et réduire les
                risques d’arnaque
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "14px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "16px",
  outline: "none",
};

const textareaStyle: React.CSSProperties = {
  padding: "14px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "16px",
  resize: "vertical",
  outline: "none",
};