package com.microsaas.validator.feature.analysis.repository;

import com.microsaas.validator.feature.analysis.model.AnalysisResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface AnalysisResultRepository extends JpaRepository<AnalysisResult, UUID> {
    List<AnalysisResult> findByIdeaIdOrderByCreatedAtDesc(UUID ideaId);

    void deleteByIdeaId(UUID ideaId);
}
