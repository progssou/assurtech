import React, { useState, useEffect } from 'react';
import { claimService } from '../services/api';

const ClaimList = () => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchClaims = async () => {
      try {
        const data = await claimService.getAll();
        setClaims(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchClaims();
  }, []);

  if (loading) return (
    <div className="card bg-white p-8 text-center">
      <div className="flex justify-center mb-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
      <p className="text-gray-600">Chargement des sinistres...</p>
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
          <span className="material-symbols-rounded mr-2 text-primary">report</span>
          Liste des Sinistres
        </h3>
      </div>
      <ul className="divide-y divide-gray-200">
        {claims.length === 0 ? (
          <li className="px-6 py-12 text-center">
            <span className="material-symbols-rounded text-gray-400 text-4xl mb-4">report</span>
            <h3 className="text-lg font-medium text-gray-900 mb-1">Aucun sinistre trouvé</h3>
            <p className="text-gray-500">Il n'y a actuellement aucun sinistre déclaré.</p>
          </li>
        ) : (
          claims.map((claim) => (
            <li key={claim.id} className="hover:bg-gray-50 transition-all">
              <div className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12 rounded-full bg-warning-color flex items-center justify-center">
                      <span className="material-symbols-rounded text-white">report</span>
                    </div>
                    <div className="ml-4">
                      <div className="text-lg font-medium text-gray-900">Sinistre #{claim.id}</div>
                      <div className="text-sm text-gray-500">{claim.description || 'Description non disponible'}</div>
                    </div>
                  </div>
                  <div className="ml-2 flex-shrink-0 flex">
                    <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      En cours
                    </span>
                  </div>
                </div>
                <div className="mt-3 flex justify-between items-center">
                  <div className="text-sm text-gray-500">
                    <span className="material-symbols-rounded text-base mr-1">calendar_today</span>
                    Date: {claim.date || 'Non spécifiée'}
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

export default ClaimList;