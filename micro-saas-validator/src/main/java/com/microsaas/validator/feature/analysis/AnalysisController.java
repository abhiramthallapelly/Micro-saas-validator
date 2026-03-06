package com.microsaas.validator.feature.analysis;

import com.microsaas.validator.feature.analysis.model.AnalysisResult;
import com.microsaas.validator.feature.analysis.service.AnalysisService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/ideas/{ideaId}/analysis")
public class AnalysisController {

    private final AnalysisService analysisService;

    public AnalysisController(AnalysisService analysisService) {
        this.analysisService = analysisService;
    }

    @PostMapping
    public ResponseEntity<AnalysisResult> analyzeIdea(@PathVariable UUID ideaId) {
        return ResponseEntity.ok(analysisService.analyze(ideaId));
    }

    @GetMapping
    public ResponseEntity<List<AnalysisResult>> getHistory(@PathVariable UUID ideaId) {
        return ResponseEntity.ok(analysisService.getHistory(ideaId));
    }
}
