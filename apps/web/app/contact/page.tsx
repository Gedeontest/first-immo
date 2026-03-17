"use client";

import { useState } from "react";

export default function ContactPage() {
  const [envoye, setEnvoye] = useState(false);

  return (
    <main>
      <section className="container">
        <div className="page-hero-center">
          <h1 className="page-title">Contactez FIRST IMMO</h1>
          <p className="page-subtitle">
            Vous souhaitez acheter, louer, vérifier un bien ou obtenir plus
            d’informations ? Laissez-nous votre message.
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
          <div className="card">
            <div className="card-body">
              <h2 style={{ fontSize: "26px", marginTop: 0, marginBottom: "10px" }}>
                Envoyer un message
              </h2>

              <p
                style={{
                  color: "var(--muted)",
                  marginBottom: "25px",
                  lineHeight: "1.7",
                }}
              >
                Remplissez ce formulaire et notre équipe vous répondra rapidement.
              </p>

              {!envoye ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setEnvoye(true);
                  }}
                  className="form-grid"
                >
                  <input
                    type="text"
                    placeholder="Votre nom"
                    className="form-control"
                  />

                  <input
                    type="email"
                    placeholder="Votre adresse e-mail"
                    className="form-control"
                  />

                  <input
                    type="tel"
                    placeholder="Votre numéro de téléphone"
                    className="form-control"
                  />

                  <select className="form-control" defaultValue="">
                    <option value="" disabled>
                      Choisissez un sujet
                    </option>
                    <option>Achat d’un bien</option>
                    <option>Location d’un bien</option>
                    <option>Vérification d’un bien</option>
                    <option>Partenariat</option>
                    <option>Autre demande</option>
                  </select>

                  <textarea
                    placeholder="Votre message"
                    rows={6}
                    className="form-control"
                  />

                  <button type="submit" className="primary-btn" style={{ width: "100%" }}>
                    Envoyer le message
                  </button>
                </form>
              ) : (
                <div className="success-box">
                  <strong>Message envoyé avec succès.</strong>
                  <br />
                  Merci pour votre demande. FIRST IMMO vous répondra par e-mail
                  ou par téléphone.
                </div>
              )}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gap: "18px",
            }}
          >
            <div className="card">
              <div className="card-body">
                <h3 style={{ marginTop: 0, marginBottom: "10px" }}>
                  Informations de contact
                </h3>
                <p style={{ color: "var(--muted)", lineHeight: "1.8", margin: 0 }}>
                  E-mail : contact@firstimmo.com
                  <br />
                  Téléphone : +225 90 00 00 00
                  <br />
                  WhatsApp : +225 90 00 00 00
                </p>
              </div>
            </div>

            <div className="card">
              <div className="card-body">
                <h3 style={{ marginTop: 0, marginBottom: "10px" }}>Horaires</h3>
                <p style={{ color: "var(--muted)", lineHeight: "1.8", margin: 0 }}>
                  Lundi - Vendredi : 8h00 - 18h00
                  <br />
                  Samedi : 9h00 - 14h00
                  <br />
                  Dimanche : Fermé
                </p>
              </div>
            </div>

            <div className="card">
              <div
                className="card-body"
                style={{
                  background: "var(--dark)",
                  color: "#fff",
                  borderRadius: "var(--radius)",
                }}
              >
                <h3 style={{ marginTop: 0, marginBottom: "10px" }}>
                  Besoin d’un accompagnement rapide ?
                </h3>
                <p style={{ color: "#ddd", lineHeight: "1.8", marginBottom: "15px" }}>
                  Notre équipe peut vous guider pour acheter, louer ou vérifier un bien.
                </p>

                <button className="secondary-btn">
                  Contacter sur WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}