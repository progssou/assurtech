package com.assurtech.claims.model;

import java.time.LocalDate;

public class Claim {
    private Long id;
    private Long contractId;
    private String claimNumber;
    private String description;
    private LocalDate incidentDate;
    private Double claimedAmount;
    private String status;

    // Constructeurs
    public Claim() {}

    public Claim(Long id, Long contractId, String claimNumber, String description, LocalDate incidentDate, Double claimedAmount, String status) {
        this.id = id;
        this.contractId = contractId;
        this.claimNumber = claimNumber;
        this.description = description;
        this.incidentDate = incidentDate;
        this.claimedAmount = claimedAmount;
        this.status = status;
    }

    // Getters et Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getContractId() {
        return contractId;
    }

    public void setContractId(Long contractId) {
        this.contractId = contractId;
    }

    public String getClaimNumber() {
        return claimNumber;
    }

    public void setClaimNumber(String claimNumber) {
        this.claimNumber = claimNumber;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDate getIncidentDate() {
        return incidentDate;
    }

    public void setIncidentDate(LocalDate incidentDate) {
        this.incidentDate = incidentDate;
    }

    public Double getClaimedAmount() {
        return claimedAmount;
    }

    public void setClaimedAmount(Double claimedAmount) {
        this.claimedAmount = claimedAmount;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}