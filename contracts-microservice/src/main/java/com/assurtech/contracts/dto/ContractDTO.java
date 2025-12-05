package com.assurtech.contracts.dto;

import java.time.LocalDate;

public class ContractDTO {
    private Long clientId;
    private String contractNumber;
    private String type;
    private LocalDate startDate;
    private LocalDate endDate;
    private Double premium;

    // Constructeurs
    public ContractDTO() {}

    public ContractDTO(Long clientId, String contractNumber, String type, LocalDate startDate, LocalDate endDate, Double premium) {
        this.clientId = clientId;
        this.contractNumber = contractNumber;
        this.type = type;
        this.startDate = startDate;
        this.endDate = endDate;
        this.premium = premium;
    }

    // Getters et Setters
    public Long getClientId() {
        return clientId;
    }

    public void setClientId(Long clientId) {
        this.clientId = clientId;
    }

    public String getContractNumber() {
        return contractNumber;
    }

    public void setContractNumber(String contractNumber) {
        this.contractNumber = contractNumber;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public Double getPremium() {
        return premium;
    }

    public void setPremium(Double premium) {
        this.premium = premium;
    }
}