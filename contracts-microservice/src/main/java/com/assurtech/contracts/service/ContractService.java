package com.assurtech.contracts.service;

import com.assurtech.contracts.model.Contract;
import com.assurtech.contracts.repository.ContractRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ContractService {
    
    @Autowired
    private ContractRepository contractRepository;

    public List<Contract> getAllContracts() {
        return contractRepository.findAll();
    }

    public Contract getContractById(Long id) {
        return contractRepository.findById(id);
    }

    public Contract createContract(Contract contract) {
        return contractRepository.save(contract);
    }

    public Contract updateContract(Long id, Contract contractDetails) {
        Contract contract = contractRepository.findById(id);
        if (contract != null) {
            contract.setClientId(contractDetails.getClientId());
            contract.setContractNumber(contractDetails.getContractNumber());
            contract.setType(contractDetails.getType());
            contract.setStartDate(contractDetails.getStartDate());
            contract.setEndDate(contractDetails.getEndDate());
            contract.setPremium(contractDetails.getPremium());
            return contractRepository.save(contract);
        }
        return null;
    }

    public void deleteContract(Long id) {
        contractRepository.deleteById(id);
    }
}