import React, { useState, useEffect } from 'react';
import { contractService } from '../services/api';

const ContractList = () => {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContracts = async () => {
      try {
        const data = await contractService.getAll();
        setContracts(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchContracts();
  }, []);

  if (loading) return (
    <div className="card bg-white p-8 text-center">
      <div className="flex justify-center mb-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
      <p className="text-gray-600">Chargement des contrats...</p>
    </div>
  );
  
  if (error) return (
    <div className="card bg-white p-6 text-center">
      <div className="flex justify-center mb-4">
        <span className="material-symbols-rounded text-danger-color text-3xl">error</span>
      </div>
      <p className="text-danger-color font-medium">Erreur: {error}</p>
    </div>
  );

  return (
    <div className="card gradient-card border border-gray-100">
      <div className="px-6 py-5 border-b border-gray-200">
        <h3 className="text-lg leading-6 font-medium text-gray-900 flex items-center">
          <span className="material-symbols-rounded mr-2 text-primary">description</span>
          Liste des Contrats
        </h3>
      </div>
      <ul className="divide-y divide-gray-200">
        {contracts.length === 0 ? (
          <li className="px-6 py-12 text-center">
            <span className="material-symbols-rounded text-gray-400 text-4xl mb-4">description</span>
            <h3 className="text-lg font-medium text-gray-900 mb-1">Aucun contrat trouvé</h3>
            <p className="text-gray-500">Il n'y a actuellement aucun contrat dans le système.</p>
          </li>
        ) : (
          contracts.map((contract) => (
            <li key={contract.id} className="hover:bg-gray-50 transition-all">
              <div className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12 rounded-full bg-primary flex items-center justify-center">
                      <span className="material-symbols-rounded text-white">description</span>
                    </div>
                    <div className="ml-4">
                      <div className="text-lg font-medium text-gray-900">Contrat #{contract.id}</div>
                      <div className="text-sm text-gray-500">Type: {contract.type || 'Non spécifié'}</div>
                    </div>
                  </div>
                  <div className="ml-2 flex-shrink-0 flex">
                    <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Actif
                    </span>
                  </div>
                </div>
                <div className="mt-3 flex justify-between items-center">
                  <div className="text-sm text-gray-500">
                    <span className="material-symbols-rounded text-base mr-1">calendar_today</span>
                    Date début: {contract.startDate || 'Non spécifiée'}
                  </div>
                  <button className="inline-flex items-center text-sm text-primary hover:text-primary-dark transition-colors">
                    <span className="material-symbols-rounded text-base mr-1">visibility</span>
                    Voir détails
                  </button>
                </div>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default ContractList;