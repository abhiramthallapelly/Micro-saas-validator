package com.microsaas.validator.feature.idea.repository;

import com.microsaas.validator.feature.idea.model.Idea;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface IdeaRepository extends JpaRepository<Idea, UUID> {
    Page<Idea> findByUserId(UUID userId, Pageable pageable);
}
