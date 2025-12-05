// Configuration de l'API pour interagir avec la passerelle MuleSoft
const API_BASE_URL = 'http://localhost:8081/api';

// Configuration des endpoints
export const API_ENDPOINTS = {
  CLIENTS: `${API_BASE_URL}/clients`,
  CONTRACTS: `${API_BASE_URL}/contracts`,
  CLAIMS: `${API_BASE_URL}/claims`,
  PRICING: `${API_BASE_URL}/pricing`
};

// Service API générique avec Axios
import axios from 'axios';

class ApiService {
  // GET request
  async get(endpoint) {
    try {
      const response = await axios.get(endpoint);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la requête GET:', error);
      throw error;
    }
  }

  // POST request
  async post(endpoint, data) {
    try {
      const response = await axios.post(endpoint, data);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la requête POST:', error);
      throw error;
    }
  }
}

// Instance du service API
export const apiService = new ApiService();

// Services spécifiques pour chaque entité
export const clientService = {
  getAll: () => apiService.get(API_ENDPOINTS.CLIENTS),
  create: (client) => apiService.post(API_ENDPOINTS.CLIENTS, client)
};

export const contractService = {
  getAll: () => apiService.get(API_ENDPOINTS.CONTRACTS),
  create: (contract) => apiService.post(API_ENDPOINTS.CONTRACTS, contract)
};

export const claimService = {
  getAll: () => apiService.get(API_ENDPOINTS.CLAIMS),
  create: (claim) => apiService.post(API_ENDPOINTS.CLAIMS, claim)
};

export const pricingService = {
  calculate: (pricingData) => apiService.post(API_ENDPOINTS.PRICING, pricingData)
};