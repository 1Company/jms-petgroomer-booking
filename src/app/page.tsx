'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-purple-600 to-purple-800 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              🐕 TrimBoek
            </h1>
            <p className="text-xl mb-8 text-purple-100">
              Online boeken voor hondentrimmers. Simpel. Snel. Geen gedoe.
            </p>
            <div className="flex gap-4 justify-center">
              <Link 
                href="/book/demo"
                className="bg-white text-purple-700 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition"
              >
                Demo Bekijken
              </Link>
              <Link 
                href="/admin"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition"
              >
                Inloggen
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Waarom TrimBoek?
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold mb-2">Klanten Boeken Zelf</h3>
            <p className="text-gray-600">
              Deel je boekingslink. Klanten zien prijzen per hondgrootte en boeken direct.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">⏰</div>
            <h3 className="text-xl font-semibold mb-2">Automatische Herinneringen</h3>
            <p className="text-gray-600">
              24 uur van tevoren een herinnering. Minder no-shows, meer omzet.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-semibold mb-2">Notities per Dier</h3>
            <p className="text-gray-600">
              "Bijt soms", "Angstig voor föhn" - alles onthouden voor de volgende keer.
            </p>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Simpele Prijzen
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border">
              <h3 className="text-xl font-semibold mb-2">Basis</h3>
              <div className="text-4xl font-bold text-purple-600 mb-4">€19<span className="text-lg text-gray-500">/mnd</span></div>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Online boeken</li>
                <li>✓ Agenda overzicht</li>
                <li>✓ Prijzen per grootte</li>
                <li>✓ Klant notities</li>
              </ul>
            </div>
            
            <div className="bg-purple-600 text-white p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-4">€39<span className="text-lg text-purple-200">/mnd</span></div>
              <ul className="space-y-2 text-purple-100">
                <li>✓ Alles van Basis</li>
                <li>✓ SMS herinneringen</li>
                <li>✓ Online betalen</li>
                <li>✓ Meerdere medewerkers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>© 2026 TrimBoek - Een JMS Product</p>
        </div>
      </footer>
    </main>
  );
}
