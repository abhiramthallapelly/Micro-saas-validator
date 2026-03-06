package com.microsaas.validator.feature.analysis.model;

import com.microsaas.validator.common.BaseEntity;
import com.microsaas.validator.feature.idea.model.Idea;
import io.hypersistence.utils.hibernate.type.json.JsonType;
import org.hibernate.annotations.Type;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.util.Objects;
import java.util.List;

@Entity
@Table(name = "analysis_results")
@JsonIgnoreProperties({ "hibernateLazyInitializer", "handler" })
public class AnalysisResult extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "idea_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private Idea idea;

    @Column(nullable = false)
    private Integer opportunityScore; // 0-100

    @Column(nullable = false)
    private Integer trendScore;

    @Column(nullable = false)
    private Integer competitionScore;

    @Column(nullable = false)
    private Integer gapScore;

    @Column(nullable = false)
    private Integer uniquenessScore;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Decision verdict;

    @Type(JsonType.class)
    @Column(columnDefinition = "jsonb")
    private List<SwotEntry> swotAnalysis;

    public AnalysisResult() {
    }

    public AnalysisResult(Idea idea, Integer opportunityScore, Integer trendScore, Integer competitionScore,
            Integer gapScore, Integer uniquenessScore, Decision verdict, List<SwotEntry> swotAnalysis) {
        this.idea = idea;
        this.opportunityScore = opportunityScore;
        this.trendScore = trendScore;
        this.competitionScore = competitionScore;
        this.gapScore = gapScore;
        this.uniquenessScore = uniquenessScore;
        this.verdict = verdict;
        this.swotAnalysis = swotAnalysis;
    }

    public Idea getIdea() {
        return idea;
    }

    public void setIdea(Idea idea) {
        this.idea = idea;
    }

    public Integer getOpportunityScore() {
        return opportunityScore;
    }

    public void setOpportunityScore(Integer opportunityScore) {
        this.opportunityScore = opportunityScore;
    }

    public Integer getTrendScore() {
        return trendScore;
    }

    public void setTrendScore(Integer trendScore) {
        this.trendScore = trendScore;
    }

    public Integer getCompetitionScore() {
        return competitionScore;
    }

    public void setCompetitionScore(Integer competitionScore) {
        this.competitionScore = competitionScore;
    }

    public Integer getGapScore() {
        return gapScore;
    }

    public void setGapScore(Integer gapScore) {
        this.gapScore = gapScore;
    }

    public Integer getUniquenessScore() {
        return uniquenessScore;
    }

    public void setUniquenessScore(Integer uniquenessScore) {
        this.uniquenessScore = uniquenessScore;
    }

    public Decision getVerdict() {
        return verdict;
    }

    public void setVerdict(Decision verdict) {
        this.verdict = verdict;
    }

    public List<SwotEntry> getSwotAnalysis() {
        return swotAnalysis;
    }

    public void setSwotAnalysis(List<SwotEntry> swotAnalysis) {
        this.swotAnalysis = swotAnalysis;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o)
            return true;
        if (!(o instanceof AnalysisResult))
            return false;
        if (!super.equals(o))
            return false;
        AnalysisResult that = (AnalysisResult) o;
        return Objects.equals(idea, that.idea) && Objects.equals(opportunityScore, that.opportunityScore);
    }

    @Override
    public int hashCode() {
        return Objects.hash(super.hashCode(), idea, opportunityScore);
    }

    public static AnalysisResultBuilder builder() {
        return new AnalysisResultBuilder();
    }

    public static class AnalysisResultBuilder {
        private Idea idea;
        private Integer opportunityScore;
        private Integer trendScore;
        private Integer competitionScore;
        private Integer gapScore;
        private Integer uniquenessScore;
        private Decision verdict;
        private List<SwotEntry> swotAnalysis;

        public AnalysisResultBuilder idea(Idea idea) {
            this.idea = idea;
            return this;
        }

        public AnalysisResultBuilder opportunityScore(Integer opportunityScore) {
            this.opportunityScore = opportunityScore;
            return this;
        }

        public AnalysisResultBuilder trendScore(Integer trendScore) {
            this.trendScore = trendScore;
            return this;
        }

        public AnalysisResultBuilder competitionScore(Integer competitionScore) {
            this.competitionScore = competitionScore;
            return this;
        }

        public AnalysisResultBuilder gapScore(Integer gapScore) {
            this.gapScore = gapScore;
            return this;
        }

        public AnalysisResultBuilder uniquenessScore(Integer uniquenessScore) {
            this.uniquenessScore = uniquenessScore;
            return this;
        }

        public AnalysisResultBuilder verdict(Decision verdict) {
            this.verdict = verdict;
            return this;
        }

        public AnalysisResultBuilder swotAnalysis(List<SwotEntry> swotAnalysis) {
            this.swotAnalysis = swotAnalysis;
            return this;
        }

        public AnalysisResult build() {
            return new AnalysisResult(idea, opportunityScore, trendScore, competitionScore, gapScore, uniquenessScore,
                    verdict, swotAnalysis);
        }
    }
}
