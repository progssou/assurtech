package com.assurtech.pricing.resolver;

import com.assurtech.pricing.service.PricingService;
import graphql.schema.DataFetchingEnvironment;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

import java.util.Map;

@Controller
public class PricingResolver {

    @Autowired
    private PricingService pricingService;

    @QueryMapping
    public Map<String, Double> pricing(
            @Argument Integer age,
            @Argument String type,
            @Argument Integer bonus,
            DataFetchingEnvironment env) {
        
        double prime = pricingService.calculatePrime(age, type, bonus);
        return Map.of("prime", prime);
    }
}