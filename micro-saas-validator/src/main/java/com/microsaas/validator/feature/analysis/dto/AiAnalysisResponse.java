package com.microsaas.validator.feature.analysis.dto;

import com.microsaas.validator.feature.analysis.model.SwotEntry;
import java.util.List;

public class AiAnalysisResponse {
    private int trendScore;
    private int competitionScore;
    private int gapScore;
    private int uniquenessScore;
    private List<SwotEntry> swotAnalysis;

    public AiAnalysisResponse() {
    }

    public AiAnalysisResponse(int trendScore, int competitionScore, int gapScore, int uniquenessScore,
            List<SwotEntry> swotAnalysis) {
        this.trendScore = trendScore;
        this.competitionScore = competitionScore;
        this.gapScore = gapScore;
        this.uniquenessScore = uniquenessScore;
        this.swotAnalysis = swotAnalysis;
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

    public List<SwotEntry> getSwotAnalysis() {
        return swotAnalysis;
    }

    public void setSwotAnalysis(List<SwotEntry> swotAnalysis) {
        this.swotAnalysis = swotAnalysis;
    }

    public static AiAnalysisResponseBuilder builder() {
        return new AiAnalysisResponseBuilder();
    }

    public static class AiAnalysisResponseBuilder {
        private int trendScore;
        private int competitionScore;
        private int gapScore;
        private int uniquenessScore;
        private List<SwotEntry> swotAnalysis;

        public AiAnalysisResponseBuilder trendScore(int trendScore) {
            this.trendScore = trendScore;
            return this;
        }

        public AiAnalysisResponseBuilder competitionScore(int competitionScore) {
            this.competitionScore = competitionScore;
            return this;
        }

        public AiAnalysisResponseBuilder gapScore(int gapScore) {
            this.gapScore = gapScore;
            return this;
        }

        public AiAnalysisResponseBuilder uniquenessScore(int uniquenessScore) {
            this.uniquenessScore = uniquenessScore;
            return this;
        }

        public AiAnalysisResponseBuilder swotAnalysis(List<SwotEntry> swotAnalysis) {
            this.swotAnalysis = swotAnalysis;
            return this;
        }

        public AiAnalysisResponse build() {
            return new AiAnalysisResponse(trendScore, competitionScore, gapScore, uniquenessScore, swotAnalysis);
        }
    }
}
