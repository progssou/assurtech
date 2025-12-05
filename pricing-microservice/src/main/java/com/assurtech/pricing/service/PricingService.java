package com.assurtech.pricing.service;

import org.springframework.stereotype.Service;

@Service
public class PricingService {

    public double calculatePrime(int age, String type, int bonus) {
        // Calcul simplifié de la prime d'assurance
        double baseRate = 100.0;
        
        // Ajustement basé sur l'âge
        if (age < 25) {
            baseRate *= 1.5;
        } else if (age > 65) {
            baseRate *= 1.3;
        }
        
        // Ajustement basé sur le type d'assurance
        switch (type.toLowerCase()) {
            case "auto":
                baseRate *= 1.2;
                break;
            case "home":
                baseRate *= 1.0;
                break;
            case "life":
                baseRate *= 0.8;
                break;
            default:
                baseRate *= 1.1;
        }
        
        // Réduction basée sur le bonus
        double discount = Math.min(bonus * 0.05, 0.5); // Max 50% de réduction
        baseRate *= (1 - discount);
        
        return Math.round(baseRate * 100.0) / 100.0; // Arrondi à 2 décimales
    }
}