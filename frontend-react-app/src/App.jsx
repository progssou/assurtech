import React, { useState } from 'react';
import './App.css';
import ClientList from './components/ClientList';
import ClientForm from './components/ClientForm';
import ContractList from './components/ContractList';
import ClaimList from './components/ClaimList';
import PricingCalculator from './components/PricingCalculator';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [clients, setClients] = useState([]);

  const handleClientAdded = (newClient) => {
    setClients([...clients, newClient]);
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'clients':
        return (
          <div className="space-y-6 animate-fade-in">
            <ClientForm onClientAdded={handleClientAdded} />
            <ClientList />
          </div>
        );
      case 'contracts':
        return <div className="animate-fade-in"><ContractList /></div>;
      case 'claims':
        return <div className="animate-fade-in"><ClaimList /></div>;
      case 'pricing':
        return <div className="animate-fade-in"><PricingCalculator /></div>;
      default:
        return (
          <div className="card gradient-card max-w-4xl mx-auto animate-fade-in border border-gray-100">
            <div className="px-6 py-8 sm:p-10">
              <div className="text-center mb-8">
                <span className="material-symbols-rounded text-primary text-5xl mb-4 animate-pulse">shield</span>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Plateforme d'Assurance Tech</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Gestion complète de vos clients, contrats, sinistres et calcul de primes d'assurance
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <div className="card gradient-card p-6 text-center scale-hover transition-all duration-300 hover:scale-105 border border-gray-100">
                  <span className="material-symbols-rounded text-primary text-4xl mb-3">group</span>
                  <h3 className="text-lg font-semibold mb-2">Clients</h3>
                  <p className="text-gray-600">Gestion complète de votre base clients</p>
                </div>
                
                <div className="card gradient-card p-6 text-center scale-hover transition-all duration-300 hover:scale-105 border border-gray-100">
                  <span className="material-symbols-rounded text-primary text-4xl mb-3">description</span>
                  <h3 className="text-lg font-semibold mb-2">Contrats</h3>
                  <p className="text-gray-600">Suivi de tous vos contrats d'assurance</p>
                </div>
                
                <div className="card gradient-card p-6 text-center scale-hover transition-all duration-300 hover:scale-105 border border-gray-100">
                  <span className="material-symbols-rounded text-primary text-4xl mb-3">report</span>
                  <h3 className="text-lg font-semibold mb-2">Sinistres</h3>
                  <p className="text-gray-600">Traitement des déclarations de sinistres</p>
                </div>
                
                <div className="card gradient-card p-6 text-center scale-hover transition-all duration-300 hover:scale-105 border border-gray-100">
                  <span className="material-symbols-rounded text-primary text-4xl mb-3">calculate</span>
                  <h3 className="text-lg font-semibold mb-2">Calcul de Primes</h3>
                  <p className="text-gray-600">Estimation instantanée des primes</p>
                </div>
              </div>
              
              <div className="text-center">
                <button
                  onClick={() => setActiveTab('clients')}
                  type="button"
                  className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-full text-white bg-gradient-primary hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary shadow-strong transition-all transform hover:scale-105 duration-300"
                >
                  Commencer maintenant
                  <span className="material-symbols-rounded ml-2">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen gradient-bg-enhanced bg-pattern-dots">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <span className="material-symbols-rounded text-primary text-3xl transition-transform duration-300 hover:rotate-12">shield</span>
                <span className="ml-3 text-2xl font-bold text-gray-900 transition-colors duration-300 hover:text-primary">AssurTech</span>
              </div>
            </div>
            <div className="hidden md:flex md:space-x-10">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`border-transparent text-gray-600 hover:text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-lg font-medium transition-all duration-300 ${activeTab === 'dashboard' ? 'border-primary text-gray-900' : ''}`}
              >
                <span className="material-symbols-rounded mr-2">dashboard</span>
                Tableau de bord
              </button>
              <button
                onClick={() => setActiveTab('clients')}
                className={`border-transparent text-gray-600 hover:text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-lg font-medium transition-all duration-300 ${activeTab === 'clients' ? 'border-primary text-gray-900' : ''}`}
              >
                <span className="material-symbols-rounded mr-2">group</span>
                Clients
              </button>
              <button
                onClick={() => setActiveTab('contracts')}
                className={`border-transparent text-gray-600 hover:text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-lg font-medium transition-all duration-300 ${activeTab === 'contracts' ? 'border-primary text-gray-900' : ''}`}
              >
                <span className="material-symbols-rounded mr-2">description</span>
                Contrats
              </button>
              <button
                onClick={() => setActiveTab('claims')}
                className={`border-transparent text-gray-600 hover:text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-lg font-medium transition-all duration-300 ${activeTab === 'claims' ? 'border-primary text-gray-900' : ''}`}
              >
                <span className="material-symbols-rounded mr-2">report</span>
                Sinistres
              </button>
              <button
                onClick={() => setActiveTab('pricing')}
                className={`border-transparent text-gray-600 hover:text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-lg font-medium transition-all duration-300 ${activeTab === 'pricing' ? 'border-primary text-gray-900' : ''}`}
              >
                <span className="material-symbols-rounded mr-2">calculate</span>
                Calcul de prime
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Contenu principal */}
      <main className="py-12 px-4 sm:px-6 lg:px-8 transition-all duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="px-4 py-2 sm:px-0">
            {renderActiveTab()}
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200 py-8 mt-12 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-500">
            <p className="transition-all duration-300 hover:text-gray-700">© 2025 AssurTech - Plateforme de gestion d'assurance</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;