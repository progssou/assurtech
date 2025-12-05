package com.assurtech.clients.repository;

import com.assurtech.clients.model.Client;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class ClientRepository {
    private final Map<Long, Client> clients = new HashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    public List<Client> findAll() {
        return new ArrayList<>(clients.values());
    }

    public Client findById(Long id) {
        return clients.get(id);
    }

    public Client save(Client client) {
        if (client.getId() == null) {
            client.setId(idGenerator.getAndIncrement());
        }
        clients.put(client.getId(), client);
        return client;
    }

    public void deleteById(Long id) {
        clients.remove(id);
    }

    public boolean existsById(Long id) {
        return clients.containsKey(id);
    }
}