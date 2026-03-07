package com.microsaas.validator.feature.idea.service;

import com.microsaas.validator.modules.auth.application.AuthService;
import com.microsaas.validator.modules.auth.domain.User;
import com.microsaas.validator.feature.idea.dto.IdeaDto;
import com.microsaas.validator.feature.idea.model.Idea;
import com.microsaas.validator.feature.idea.repository.IdeaRepository;
import com.microsaas.validator.feature.analysis.repository.AnalysisResultRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
public class IdeaService {

    private final IdeaRepository ideaRepository;
    private final AuthService authService;
    private final AnalysisResultRepository analysisResultRepository;

    public IdeaService(IdeaRepository ideaRepository, AuthService authService,
            AnalysisResultRepository analysisResultRepository) {
        this.ideaRepository = ideaRepository;
        this.authService = authService;
        this.analysisResultRepository = analysisResultRepository;
    }

    @Transactional
    public IdeaDto.Response createIdea(IdeaDto.CreateRequest request) {
        User user = authService.getCurrentUser();

        Idea idea = Idea.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .user(user)
                .build();

        idea = ideaRepository.save(idea);

        return mapToResponse(idea);
    }

    @Transactional(readOnly = true)
    public Page<IdeaDto.Response> getMyIdeas(Pageable pageable) {
        User user = authService.getCurrentUser();
        return ideaRepository.findByUserId(user.getId(), pageable).map(this::mapToResponse);
    }

    private IdeaDto.Response mapToResponse(Idea idea) {
        com.microsaas.validator.feature.analysis.model.AnalysisResult latest = idea.getLatestAnalysis();
        IdeaDto.AnalysisResultResponse analysisResponse = null;
        if (latest != null) {
            analysisResponse = new IdeaDto.AnalysisResultResponse(
                    latest.getOpportunityScore(),
                    latest.getTrendScore(),
                    latest.getCompetitionScore(),
                    latest.getGapScore(),
                    latest.getUniquenessScore(),
                    latest.getVerdict().name(),
                    latest.getSwotAnalysis());
        }
        return new IdeaDto.Response(idea.getId(), idea.getTitle(), idea.getDescription(), idea.getCreatedAt(),
                analysisResponse);
    }

    private static final org.slf4j.Logger logger = org.slf4j.LoggerFactory.getLogger(IdeaService.class);

    @Transactional(readOnly = true)
    public Idea getIdeaEntity(UUID id) {
        String currentEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        logger.info("Looking up Idea: {} for user: {}", id, currentEmail);

        Idea idea = ideaRepository.findById(id).orElseThrow(() -> {
            logger.error("Idea with ID {} not found in database", id);
            return new RuntimeException("Idea not found");
        });

        if (!idea.getUser().getEmail().equals(currentEmail)) {
            logger.error("User {} is not authorized to access idea {}", currentEmail, id);
            throw new RuntimeException("Unauthorized");
        }
        return idea;
    }

    @Transactional
    public void deleteIdea(UUID id) {
        Idea idea = getIdeaEntity(id); // Ensures it exists and user owns it
        analysisResultRepository.deleteByIdeaId(id);
        ideaRepository.delete(idea);
        logger.info("Successfully deleted idea {}", id);
    }
}
