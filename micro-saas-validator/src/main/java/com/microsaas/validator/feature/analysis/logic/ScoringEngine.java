package com.microsaas.validator.feature.analysis.logic;

import com.microsaas.validator.feature.analysis.model.Decision;
import org.springframework.stereotype.Component;

@Component
public class ScoringEngine {

    private static final double WEIGHT_TREND = 1.5;
    private static final double WEIGHT_COMP = 2.0; // High impact
    private static final double WEIGHT_GAP = 1.5;
    private static final double WEIGHT_UNIQUE = 1.0;

    public static class ScoreResult {
        private int finalScore;
        private Decision verdict;

        public int getFinalScore() {
            return finalScore;
        }

        public void setFinalScore(int finalScore) {
            this.finalScore = finalScore;
        }

        public Decision getVerdict() {
            return verdict;
        }

        public void setVerdict(Decision verdict) {
            this.verdict = verdict;
        }
    }

    public ScoreResult calculate(int trend, int competition, int gap, int unique) {
        // Inverse competition: High competition (e.g., 90) means Low Opportunity (10).
        // If competition is 0 (Blue Ocean), opportunity from this factor is 100.
        double invComp = 100.0 - competition;

        double numerator = (trend * WEIGHT_TREND) +
                (invComp * WEIGHT_COMP) +
                (gap * WEIGHT_GAP) +
                (unique * WEIGHT_UNIQUE);

        double totalWeight = WEIGHT_TREND + WEIGHT_COMP + WEIGHT_GAP + WEIGHT_UNIQUE;

        int finalScore = (int) Math.round(numerator / totalWeight);
        finalScore = Math.max(0, Math.min(100, finalScore)); // Clamp 0-100

        ScoreResult result = new ScoreResult();
        result.setFinalScore(finalScore);
        result.setVerdict(categorize(finalScore));

        return result;
    }

    private Decision categorize(int score) {
        if (score >= 80)
            return Decision.BUILD;
        if (score >= 60)
            return Decision.MODERATE;
        if (score >= 40)
            return Decision.PIVOT;
        return Decision.DROP;
    }
}
