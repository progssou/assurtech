package com.assurtech.contracts.repository;

import com.assurtech.contracts.model.Contract;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class ContractRepository {
    private final Map<Long, Contract> contracts = new HashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    public List<Contract> findAll() {
        return new ArrayList<>(contracts.values());
    }

    public Contract findById(Long id) {
        return contracts.get(id);
    }

    public Contract save(Contract contract) {
        if (contract.getId() == null) {
            contract.setId(idGenerator.getAndIncrement());
        }
        contracts.put(contract.getId(), contract);
        return contract;
    }

    public void deleteById(Long id) {
        contracts.remove(id);
    }

    public boolean existsById(Long id) {
        return contracts.containsKey(id);
    }
}