package com.microsaas.validator.feature.idea.model;

import com.microsaas.validator.common.BaseEntity;
import com.microsaas.validator.modules.auth.domain.User;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.util.Objects;

@Entity
@Table(name = "ideas")
@JsonIgnoreProperties({ "hibernateLazyInitializer", "handler" })
public class Idea extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private User user;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @OneToMany(mappedBy = "idea", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private java.util.List<com.microsaas.validator.feature.analysis.model.AnalysisResult> analysisResults;

    public Idea() {
    }

    public Idea(User user, String title, String description) {
        this.user = user;
        this.title = title;
        this.description = description;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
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

    public java.util.List<com.microsaas.validator.feature.analysis.model.AnalysisResult> getAnalysisResults() {
        return analysisResults;
    }

    public void setAnalysisResults(
            java.util.List<com.microsaas.validator.feature.analysis.model.AnalysisResult> analysisResults) {
        this.analysisResults = analysisResults;
    }

    public com.microsaas.validator.feature.analysis.model.AnalysisResult getLatestAnalysis() {
        if (analysisResults == null || analysisResults.isEmpty()) {
            return null;
        }
        return analysisResults.get(0); // Assuming sorted by date in query if needed, or we just take first
    }

    @Override
    public boolean equals(Object o) {
        if (this == o)
            return true;
        if (!(o instanceof Idea))
            return false;
        if (!super.equals(o))
            return false;
        Idea idea = (Idea) o;
        return Objects.equals(title, idea.title) && Objects.equals(user, idea.user);
    }

    @Override
    public int hashCode() {
        return Objects.hash(super.hashCode(), title, user);
    }

    public static IdeaBuilder builder() {
        return new IdeaBuilder();
    }

    public static class IdeaBuilder {
        private User user;
        private String title;
        private String description;

        public IdeaBuilder user(User user) {
            this.user = user;
            return this;
        }

        public IdeaBuilder title(String title) {
            this.title = title;
            return this;
        }

        public IdeaBuilder description(String description) {
            this.description = description;
            return this;
        }

        public Idea build() {
            return new Idea(user, title, description);
        }
    }
}
