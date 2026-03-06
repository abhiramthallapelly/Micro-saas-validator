package com.microsaas.validator.feature.analysis.service;

import com.microsaas.validator.feature.analysis.dto.AiAnalysisResponse;
import com.microsaas.validator.feature.analysis.client.AiClient;
import com.microsaas.validator.feature.analysis.model.AnalysisResult;
import com.microsaas.validator.feature.analysis.repository.AnalysisResultRepository;
import com.microsaas.validator.feature.analysis.logic.ScoringEngine;
import com.microsaas.validator.feature.idea.model.Idea;
import com.microsaas.validator.feature.idea.service.IdeaService;
import com.microsaas.validator.feature.idea.service.IdeaService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class AnalysisService {

    private final IdeaService ideaService;
    private final AiClient aiClient;
    private final ScoringEngine scoringEngine;
    private final AnalysisResultRepository analysisResultRepository;

    public AnalysisService(IdeaService ideaService, AiClient aiClient, ScoringEngine scoringEngine,
            AnalysisResultRepository analysisResultRepository) {
        this.ideaService = ideaService;
        this.aiClient = aiClient;
        this.scoringEngine = scoringEngine;
        this.analysisResultRepository = analysisResultRepository;
    }

    @Transactional
    public AnalysisResult analyze(UUID ideaId) {
        Idea idea = ideaService.getIdeaEntity(ideaId);

        // 1. Get Signals from AI
        AiAnalysisResponse signals = aiClient.analyzeIdea(idea.getTitle(), idea.getDescription());

        // 2. Calculate Internal Score
        ScoringEngine.ScoreResult scoreResult = scoringEngine.calculate(
                signals.getTrendScore(),
                signals.getCompetitionScore(),
                signals.getGapScore(),
                signals.getUniquenessScore());

        // 3. Persist
        AnalysisResult result = AnalysisResult.builder()
                .idea(idea)
                .trendScore(signals.getTrendScore())
                .competitionScore(signals.getCompetitionScore())
                .gapScore(signals.getGapScore())
                .uniquenessScore(signals.getUniquenessScore())
                .opportunityScore(scoreResult.getFinalScore())
                .verdict(scoreResult.getVerdict())
                .swotAnalysis(signals.getSwotAnalysis())
                .build();

        return analysisResultRepository.save(result);
    }

    @Transactional(readOnly = true)
    public List<AnalysisResult> getHistory(UUID ideaId) {
        // Validate ownership via ideaService
        ideaService.getIdeaEntity(ideaId);
        return analysisResultRepository.findByIdeaIdOrderByCreatedAtDesc(ideaId);
    }
}
