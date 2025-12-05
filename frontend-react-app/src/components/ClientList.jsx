import React, { useState, useEffect } from 'react';
import { clientService } from '../services/api';

const ClientList = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const data = await clientService.getAll();
        setClients(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  if (loading) return (
    <div className="card bg-white p-8 text-center animate-fade-in">
      <div className="flex justify-center mb-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
      <p className="text-gray-600">Chargement des clients...</p>
    </div>
  );
  
  if (error) return (
    <div className="card bg-white p-6 text-center animate-fade-in">
      <div className="flex justify-center mb-4">
        <span className="material-symbols-rounded text-danger-color text-3xl">error</span>
      </div>
      <p className="text-danger-color font-medium">Erreur: {error}</p>
    </div>
  );

  return (
    <div className="card gradient-card animate-fade-in border border-gray-100">
      <div className="px-6 py-5 border-b border-gray-200">
        <h3 className="text-lg leading-6 font-medium text-gray-900 flex items-center">
          <span className="material-symbols-rounded mr-2 text-primary">group</span>
          Liste des Clients
        </h3>
      </div>
      <ul className="divide-y divide-gray-200">
        {clients.length === 0 ? (
          <li className="px-6 py-12 text-center transition-all duration-300">
            <span className="material-symbols-rounded text-gray-400 text-4xl mb-4">group</span>
            <h3 className="text-lg font-medium text-gray-900 mb-1">Aucun client trouvé</h3>
            <p className="text-gray-500">Commencez par ajouter votre premier client.</p>
          </li>
        ) : (
          clients.map((client) => (
            <li key={client.id} className="hover:bg-gray-50 transition-all duration-300 transform hover:scale-[1.01]">
              <div className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-12 w-12 rounded-full bg-primary flex items-center justify-center transition-all duration-300 hover:scale-110">
                      <span className="text-white font-bold text-lg">{client.name.charAt(0)}</span>
                    </div>
                    <div className="ml-4">
                      <div className="text-lg font-medium text-gray-900 transition-colors duration-300 hover:text-primary">{client.name}</div>
                      <div className="text-sm text-gray-500">{client.email}</div>
                    </div>
                  </div>
                  <div className="ml-2 flex-shrink-0 flex">
                    <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-green-100 text-green-800 transition-all duration-300 hover:scale-105">
                      Actif
                    </span>
                  </div>
                </div>
                <div className="mt-3 flex justify-end">
                  <span className="inline-flex items-center text-sm text-gray-500 transition-all duration-300 hover:text-gray-700">
                    <span className="material-symbols-rounded text-base mr-1">badge</span>
                    ID: {client.id}
                  </span>
                </div>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default ClientList;