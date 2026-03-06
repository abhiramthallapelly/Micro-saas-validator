package com.microsaas.validator.feature.idea.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;
import java.util.UUID;

public class IdeaDto {

    public static class CreateRequest {
        @NotBlank(message = "Title is required")
        @Size(max = 150, message = "Title too long")
        private String title;

        @NotBlank(message = "Description is required")
        @Size(min = 10, message = "Description too short")
        private String description;

        public CreateRequest() {
        }

        public String getTitle() {
            return title;
        }

        public void setTitle(String title) {
            this.title = title;
        }

        public String getDescription() {
            return description;
        }

        public void setDescription(String description) {
            this.description = description;
        }
    }

    public static class Response {
        private UUID id;
        private String title;
        private String description;
        private LocalDateTime createdAt;
        private AnalysisResultResponse latestAnalysis;

        public Response() {
        }

        public Response(UUID id, String title, String description, LocalDateTime createdAt,
                AnalysisResultResponse latestAnalysis) {
            this.id = id;
            this.title = title;
            this.description = description;
            this.createdAt = createdAt;
            this.latestAnalysis = latestAnalysis;
        }

        public UUID getId() {
            return id;
        }

        public void setId(UUID id) {
            this.id = id;
        }

        public String getTitle() {
            return title;
        }

        public void setTitle(String title) {
            this.title = title;
        }

        public String getDescription() {
            return description;
        }

        public void setDescription(String description) {
            this.description = description;
        }

        public LocalDateTime getCreatedAt() {
            return createdAt;
        }

        public void setCreatedAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
        }

        public AnalysisResultResponse getLatestAnalysis() {
            return latestAnalysis;
        }

        public void setLatestAnalysis(AnalysisResultResponse latestAnalysis) {
            this.latestAnalysis = latestAnalysis;
        }
    }

    public static class AnalysisResultResponse {
        private Integer opportunityScore;
        private int trendScore;
        private int competitionScore;
        private int gapScore;
        private int uniquenessScore;
        private String verdict;
        private java.util.List<com.microsaas.validator.feature.analysis.model.SwotEntry> swotAnalysis;

        public AnalysisResultResponse() {
        }

        public AnalysisResultResponse(Integer opportunityScore, int trendScore, int competitionScore, int gapScore,
                int uniquenessScore, String verdict,
                java.util.List<com.microsaas.validator.feature.analysis.model.SwotEntry> swotAnalysis) {
            this.opportunityScore = opportunityScore;
            this.trendScore = trendScore;
            this.competitionScore = competitionScore;
            this.gapScore = gapScore;
            this.uniquenessScore = uniquenessScore;
            this.verdict = verdict;
            this.swotAnalysis = swotAnalysis;
        }

        // Getters and setters
        public Integer getOpportunityScore() {
            return opportunityScore;
        }

        public void setOpportunityScore(Integer opportunityScore) {
            this.opportunityScore = opportunityScore;
        }

        public int getTrendScore() {
            return trendScore;
        }

        public void setTrendScore(int trendScore) {
            this.trendScore = trendScore;
        }

        public int getCompetitionScore() {
            return competitionScore;
        }

        public void setCompetitionScore(int competitionScore) {
            this.competitionScore = competitionScore;
        }

        public int getGapScore() {
            return gapScore;
        }

        public void setGapScore(int gapScore) {
            this.gapScore = gapScore;
        }

        public int getUniquenessScore() {
            return uniquenessScore;
        }

        public void setUniquenessScore(int uniquenessScore) {
            this.uniquenessScore = uniquenessScore;
        }

        public String getVerdict() {
            return verdict;
        }

        public void setVerdict(String verdict) {
            this.verdict = verdict;
        }

        public java.util.List<com.microsaas.validator.feature.analysis.model.SwotEntry> getSwotAnalysis() {
            return swotAnalysis;
        }

        public void setSwotAnalysis(
                java.util.List<com.microsaas.validator.feature.analysis.model.SwotEntry> swotAnalysis) {
            this.swotAnalysis = swotAnalysis;
        }
    }
}
