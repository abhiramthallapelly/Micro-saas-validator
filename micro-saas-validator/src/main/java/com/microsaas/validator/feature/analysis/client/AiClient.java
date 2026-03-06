package com.microsaas.validator.feature.analysis.client;

import com.microsaas.validator.feature.analysis.dto.AiAnalysisResponse;

public interface AiClient {
    AiAnalysisResponse analyzeIdea(String title, String description);
}
