package com.assurtech.claims.repository;

import com.assurtech.claims.model.Claim;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class ClaimRepository {
    private final Map<Long, Claim> claims = new HashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    public List<Claim> findAll() {
        return new ArrayList<>(claims.values());
    }

    public Claim findById(Long id) {
        return claims.get(id);
    }

    public Claim save(Claim claim) {
        if (claim.getId() == null) {
            claim.setId(idGenerator.getAndIncrement());
        }
        claims.put(claim.getId(), claim);
        return claim;
    }

    public void deleteById(Long id) {
        claims.remove(id);
    }

    public boolean existsById(Long id) {
        return claims.containsKey(id);
    }
}