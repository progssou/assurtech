import React, { useState } from 'react';
import { clientService } from '../services/api';

const ClientForm = ({ onClientAdded }) => {
  const [clientData, setClientData] = useState({
    name: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setClientData({
      ...clientData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const newClient = await clientService.create(clientData);
      onClientAdded(newClient);
      setClientData({ name: '', email: '' });
      setSuccess(true);
      // Masquer le message de succès après 3 secondes
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card gradient-card border border-gray-100">
      <div className="px-6 py-5 border-b border-gray-200">
        <h3 className="text-lg leading-6 font-medium text-gray-900 flex items-center">
          <span className="material-symbols-rounded mr-2 text-primary">person_add</span>
          Ajouter un nouveau client
        </h3>
      </div>
      <div className="px-6 py-5">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
            <input
              type="text"
              name="name"
              id="name"
              value={clientData.name}
              onChange={handleChange}
              required
              className="w-full focus:ring-primary focus:border-primary block sm:text-sm border-gray-300 rounded-md py-2 px-3 bg-white"
              placeholder="Entrez le nom du client"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Adresse email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={clientData.email}
              onChange={handleChange}
              required
              className="w-full focus:ring-primary focus:border-primary block sm:text-sm border-gray-300 rounded-md py-2 px-3 bg-white"
              placeholder="Entrez l'email du client"
            />
          </div>
          <div className="flex items-center justify-end space-x-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-gradient-primary hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all"
            >
              {loading ? (
                <>
                  <span className="animate-spin h-4 w-4 mr-2" role="status">
                    <span className="sr-only">Chargement...</span>
                  </span>
                  Ajout en cours...
                </>
              ) : (
                <>
                  <span className="material-symbols-rounded mr-2">save</span>
                  Ajouter le client
                </>
              )}
            </button>
          </div>
        </form>
        
        {error && (
          <div className="mt-4 p-4 bg-red-50 rounded-md flex items-start">
            <span className="material-symbols-rounded text-danger-color text-xl mr-2">error</span>
            <div className="text-sm text-danger-color">
              <p className="font-medium">Erreur lors de l'ajout du client</p>
              <p>{error}</p>
            </div>
          </div>
        )}
        
        {success && (
          <div className="mt-4 p-4 bg-green-50 rounded-md flex items-start">
            <span className="material-symbols-rounded text-success-color text-xl mr-2">check_circle</span>
            <div className="text-sm text-green-700">
              <p className="font-medium">Client ajouté avec succès!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientForm;