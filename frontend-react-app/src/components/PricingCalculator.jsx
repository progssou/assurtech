import React, { useState } from 'react';
import { pricingService } from '../services/api';

const PricingCalculator = () => {
  const [pricingData, setPricingData] = useState({
    age: '',
    type: '',
    bonus: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setPricingData({
      ...pricingData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Convertir les valeurs numériques
      const requestData = {
        age: parseInt(pricingData.age),
        type: pricingData.type,
        bonus: parseInt(pricingData.bonus)
      };

      const calculationResult = await pricingService.calculate(requestData);
      setResult(calculationResult);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Options pour le type d'assurance
  const insuranceTypes = [
    { value: 'auto', label: 'Automobile', icon: 'directions_car' },
    { value: 'home', label: 'Habitation', icon: 'home' },
    { value: 'life', label: 'Vie', icon: 'favorite' },
    { value: 'health', label: 'Santé', icon: 'local_hospital' }
  ];

  return (
    <div className="card gradient-card border border-gray-100">
      <div className="px-6 py-5 border-b border-gray-200">
        <h3 className="text-lg leading-6 font-medium text-gray-900 flex items-center">
          <span className="material-symbols-rounded mr-2 text-primary">calculate</span>
          Calculateur de Prime d'Assurance
        </h3>
      </div>
      <div className="px-6 py-5">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                <span className="material-symbols-rounded text-base mr-2">cake</span>
                Âge
              </label>
              <div className="mt-1 relative">
                <input
                  type="number"
                  name="age"
                  id="age"
                  value={pricingData.age}
                  onChange={handleChange}
                  required
                  min="18"
                  max="100"
                  className="w-full focus:ring-primary focus:border-primary block sm:text-sm border-gray-300 rounded-md py-2 px-3 pl-10 bg-white"
                  placeholder="Votre âge"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-rounded text-gray-400">cake</span>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                <span className="material-symbols-rounded text-base mr-2">category</span>
                Type d'assurance
              </label>
              <div className="mt-1 relative">
                <select
                  id="type"
                  name="type"
                  value={pricingData.type}
                  onChange={handleChange}
                  required
                  className="w-full focus:ring-primary focus:border-primary block sm:text-sm border-gray-300 rounded-md py-2 px-3 pl-10 appearance-none bg-white"
                >
                  <option value="">Sélectionner un type</option>
                  {insuranceTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-rounded text-gray-400">category</span>
                </div>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <span className="material-symbols-rounded text-gray-400">arrow_drop_down</span>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="bonus" className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                <span className="material-symbols-rounded text-base mr-2">star</span>
                Bonus/Malus
              </label>
              <div className="mt-1 relative">
                <input
                  type="number"
                  name="bonus"
                  id="bonus"
                  value={pricingData.bonus}
                  onChange={handleChange}
                  required
                  min="-5"
                  max="5"
                  className="w-full focus:ring-primary focus:border-primary block sm:text-sm border-gray-300 rounded-md py-2 px-3 pl-10 bg-white"
                  placeholder="Niveau de bonus/malus"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-rounded text-gray-400">star</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-gradient-primary hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all transform hover:scale-105 duration-300"
            >
              {loading ? (
                <>
                  <span className="animate-spin h-5 w-5 mr-2" role="status">
                    <span className="sr-only">Chargement...</span>
                  </span>
                  Calcul en cours...
                </>
              ) : (
                <>
                  <span className="material-symbols-rounded mr-2">calculate</span>
                  Calculer la prime
                </>
              )}
            </button>
          </div>
        </form>

        {error && (
          <div className="mt-6 p-4 bg-red-50 rounded-md flex items-start">
            <span className="material-symbols-rounded text-danger-color text-xl mr-2">error</span>
            <div className="text-sm text-danger-color">
              <p className="font-medium">Erreur lors du calcul</p>
              <p>{error}</p>
            </div>
          </div>
        )}

        {result && (
          <div className="mt-6 p-6 bg-gradient-primary rounded-xl text-white animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium flex items-center">
                <span className="material-symbols-rounded mr-2">euro</span>
                Résultat du calcul
              </h3>
              <span className="material-symbols-rounded text-2xl">celebration</span>
            </div>
            <div className="text-center py-4">
              <p className="text-sm opacity-90 mb-2">Votre prime annuelle estimée est de :</p>
              <p className="text-3xl font-bold">{result.prime.toFixed(2)} €</p>
              <p className="text-sm opacity-90 mt-2">par an</p>
            </div>
            <div className="mt-4 pt-4 border-t border-white border-opacity-20 text-sm opacity-90">
              <p className="flex items-center justify-center">
                <span className="material-symbols-rounded mr-2">info</span>
                Ce montant est une estimation indicative
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PricingCalculator;