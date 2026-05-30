import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
};

export default function LegalPage() {
  return (
    <section className="pt-32 pb-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold text-white mb-8">Mentions légales</h1>
        <div className="space-y-6 text-muted leading-relaxed">
          <div>
            <h2 className="text-white font-semibold mb-2">Éditeur du site</h2>
            <p>King Car DZ — Service mobile de diagnostic automobile</p>
            <p>Bechloul, Wilaya de Bouira, Algérie</p>
            <p>Téléphone : 0557 20 88 62</p>
          </div>
          <div>
            <h2 className="text-white font-semibold mb-2">Hébergement</h2>
            <p>Ce site est hébergé par Vercel Inc.</p>
          </div>
          <div>
            <h2 className="text-white font-semibold mb-2">Propriété intellectuelle</h2>
            <p>
              L&apos;ensemble du contenu de ce site est la propriété de King Car DZ.
              Toute reproduction est interdite sans autorisation préalable.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
