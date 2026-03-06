package com.microsaas.validator.feature.analysis.client;

import com.microsaas.validator.feature.analysis.dto.AiAnalysisResponse;
import com.microsaas.validator.feature.analysis.model.SwotEntry;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Random;

@Service
@Profile("!prod") // Active in dev/default
public class MockAiClient implements AiClient {

    private final Random random = new Random();

    @Override
    public AiAnalysisResponse analyzeIdea(String title, String description) {
        // Simulate network delay
        try {
            Thread.sleep(1000);
        } catch (InterruptedException e) {
        }

        return AiAnalysisResponse.builder()
                .trendScore(random.nextInt(40) + 60) // 60-100
                .competitionScore(random.nextInt(60) + 20) // 20-80
                .gapScore(random.nextInt(50) + 30)
                .uniquenessScore(random.nextInt(50) + 30)
                .swotAnalysis(List.of(
                        new SwotEntry("strength", "Innovative approach to " + title),
                        new SwotEntry("weakness", "Requires high initial marketing spend"),
                        new SwotEntry("opportunity", "Growing market demand for similar tools"),
                        new SwotEntry("threat", "Established competitors with deep pockets")))
                .build();
    }
}
