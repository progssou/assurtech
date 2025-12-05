package com.assurtech.claims.service;

import com.assurtech.claims.model.Claim;
import com.assurtech.claims.repository.ClaimRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClaimService {
    
    @Autowired
    private ClaimRepository claimRepository;

    public List<Claim> getAllClaims() {
        return claimRepository.findAll();
    }

    public Claim getClaimById(Long id) {
        return claimRepository.findById(id);
    }

    public Claim createClaim(Claim claim) {
        return claimRepository.save(claim);
    }

    public Claim updateClaim(Long id, Claim claimDetails) {
        Claim claim = claimRepository.findById(id);
        if (claim != null) {
            claim.setContractId(claimDetails.getContractId());
            claim.setClaimNumber(claimDetails.getClaimNumber());
            claim.setDescription(claimDetails.getDescription());
            claim.setIncidentDate(claimDetails.getIncidentDate());
            claim.setClaimedAmount(claimDetails.getClaimedAmount());
            claim.setStatus(claimDetails.getStatus());
            return claimRepository.save(claim);
        }
        return null;
    }

    public void deleteClaim(Long id) {
        claimRepository.deleteById(id);
    }
}