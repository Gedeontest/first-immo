import "./globals.css";
import Link from "next/link";
import Image from "next/image";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <div className="site-shell">
          <nav className="site-nav">
            <div className="site-brand" style={{ gap: "14px" }}>
              <Image src="/logo.png" alt="FIRST IMMO" width={72} height={72} />
              <span style={{ fontSize: "28px", fontWeight: 800 }}>FIRST IMMO</span>
            </div>

            <div className="site-nav-links">
              <Link href="/" className="site-nav-link">
                Accueil
              </Link>
              <Link href="/acheter" className="site-nav-link">
                Acheter
              </Link>
              <Link href="/louer" className="site-nav-link">
                Louer
              </Link>
              <Link href="/verifier" className="site-nav-link">
                Vérifier
              </Link>
              <Link href="/contact" className="site-nav-link">
                Contact
              </Link>
            </div>
          </nav>

          {children}

          <footer className="site-footer">
            © 2026 FIRST IMMO - Tous droits réservés
          </footer>
        </div>
      </body>
    </html>
  );
}