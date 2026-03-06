import React from 'react';
import { X, TrendingUp, Users, Target, Lightbulb, ShieldCheck, Zap, Briefcase } from 'lucide-react';
import { Button } from './Button';

interface SwotEntry {
    type: string;
    description: string;
}

interface AnalysisResult {
    id: string;
    opportunityScore: number;
    trendScore: number;
    competitionScore: number;
    gapScore: number;
    uniquenessScore: number;
    verdict: string;
    swotAnalysis: SwotEntry[];
}

interface AnalysisModalProps {
    isOpen: boolean;
    onClose: () => void;
    analysis: AnalysisResult | null;
    ideaTitle: string;
}

export const AnalysisModal: React.FC<AnalysisModalProps> = ({ isOpen, onClose, analysis, ideaTitle }) => {
    if (!isOpen || !analysis) return null;

    const getScoreColor = (score: number) => {
        if (score >= 80) return 'text-emerald-400';
        if (score >= 60) return 'text-blue-400';
        if (score >= 40) return 'text-amber-400';
        return 'text-rose-400';
    };

    const getScoreBg = (score: number) => {
        if (score >= 80) return 'bg-emerald-500/10 border-emerald-500/20';
        if (score >= 60) return 'bg-blue-500/10 border-blue-500/20';
        if (score >= 40) return 'bg-amber-500/10 border-amber-500/20';
        return 'bg-rose-500/10 border-rose-500/20';
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
            <div className="bg-slate-900 border border-slate-800 w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-3xl shadow-2xl flex flex-col">
                <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-1">Analysis for {ideaTitle}</h2>
                        <div className="flex items-center gap-2">
                            <span className={`text-sm font-bold flex items-center gap-1 ${getScoreColor(analysis.opportunityScore)}`}>
                                <Zap className="w-4 h-4" />
                                {analysis.opportunityScore}% Opportunity Score
                            </span>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-8 overflow-y-auto custom-scrollbar">
                    {/* Scores Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                        {[
                            { label: 'Market Trend', score: analysis.trendScore, icon: TrendingUp },
                            { label: 'Competition', score: analysis.competitionScore, icon: Users },
                            { label: 'Market Gap', score: analysis.gapScore, icon: Target },
                            { label: 'Uniqueness', score: analysis.uniquenessScore, icon: Lightbulb },
                        ].map((item, i) => (
                            <div key={i} className={`p-4 rounded-2xl border ${getScoreBg(item.score)}`}>
                                <div className="flex items-center gap-3 mb-3">
                                    <div className={`p-2 rounded-lg bg-slate-950/50 ${getScoreColor(item.score)}`}>
                                        <item.icon className="w-4 h-4" />
                                    </div>
                                    <span className="text-sm font-medium text-slate-300">{item.label}</span>
                                </div>
                                <div className={`text-2xl font-bold ${getScoreColor(item.score)}`}>
                                    {item.score}%
                                </div>
                                <div className="w-full bg-slate-950/50 h-1.5 rounded-full mt-3 overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-1000 ${getScoreColor(item.score).replace('text', 'bg')}`}
                                        style={{ width: `${item.score}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Verdict Card */}
                    <div className="bg-blue-600/10 border border-blue-500/20 rounded-3xl p-6 mb-10">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-500/30">
                                <ShieldCheck className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white">The Verdict</h3>
                                <p className="text-blue-400 font-medium">{analysis.verdict.replace(/_/g, ' ')}</p>
                            </div>
                        </div>
                        <p className="text-slate-400 leading-relaxed italic">
                            "Based on our deep market analysis and AI signals, this idea shows
                            {analysis.opportunityScore > 75 ? ' exceptional potential' : analysis.opportunityScore > 50 ? ' significant promise' : ' some challenges'}
                            for a Micro-SaaS venture. Recommended focus:
                            {analysis.swotAnalysis.find(s => s.type === 'STRENGTH')?.description || 'Iterate on market-product fit.'}"
                        </p>
                    </div>

                    {/* SWOT Analysis */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-slate-400" />
                            SWOT Analysis
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {['STRENGTH', 'WEAKNESS', 'OPPORTUNITY', 'THREAT'].map((type) => {
                                const items = analysis.swotAnalysis.filter(s => s.type === type);
                                return (
                                    <div key={type} className="space-y-3">
                                        <h4 className={`text-sm font-bold tracking-wider ${type === 'STRENGTH' ? 'text-emerald-400' :
                                            type === 'WEAKNESS' ? 'text-rose-400' :
                                                type === 'OPPORTUNITY' ? 'text-blue-400' : 'text-amber-400'
                                            }`}>
                                            {type}S
                                        </h4>
                                        <div className="space-y-2">
                                            {items.map((item, idx) => (
                                                <div key={idx} className="flex gap-3 p-3 bg-slate-800/40 border border-slate-800 rounded-xl text-sm text-slate-300">
                                                    <div className="mt-1">
                                                        <Zap className="w-3 h-3 text-slate-500" />
                                                    </div>
                                                    {item.description}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-slate-800 bg-slate-900/50 flex justify-end">
                    <Button onClick={onClose} variant="outline">Close Analysis</Button>
                </div>
            </div>
        </div>
    );
};
