import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Button } from '../components/Button';
import { Plus, Rocket, BarChart3, Clock, Zap } from 'lucide-react';
import { ideaService } from '../services/auth.service';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AnalysisModal } from '../components/AnalysisModal';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Dashboard: React.FC = () => {
    const queryClient = useQueryClient();
    const { token, user } = useAuth();
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        if (!token) {
            navigate('/login');
        }
    }, [token, navigate]);
    const [newIdea, setNewIdea] = useState({ title: '', description: '' });
    const [selectedIdea, setSelectedIdea] = useState<any>(null);
    const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);

    const { data: ideas, isLoading } = useQuery({
        queryKey: ['ideas'],
        queryFn: ideaService.getMyIdeas,
    });

    const analyzeMutation = useMutation({
        mutationFn: ideaService.analyzeIdea,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['ideas'] });
        },
    });

    const createMutation = useMutation({
        mutationFn: ideaService.createIdea,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['ideas'] });
            setIsModalOpen(false);
            setNewIdea({ title: '', description: '' });
            // Auto-trigger analysis
            if (data?.id) {
                analyzeMutation.mutate(data.id);
            }
        },
    });

    const handleCreateIdea = (e: React.FormEvent) => {
        e.preventDefault();
        createMutation.mutate(newIdea);
    };

    const handleViewAnalysis = async (idea: any) => {
        setSelectedIdea(idea);
        setIsAnalysisModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2">
                            {user?.fullName ? `Welcome back, ${user.fullName.split(' ')[0]}!` : 'My Ideas'}
                        </h1>
                        <p className="text-slate-400">Manage and validate your Micro-SaaS concepts</p>
                    </div>
                    <Button onClick={() => setIsModalOpen(true)} className="h-11">
                        <Plus className="w-5 h-5 mr-2" />
                        New Idea
                    </Button>
                </div>

                {isLoading ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-48 bg-slate-900/50 border border-slate-800 rounded-2xl animate-pulse" />
                        ))}
                    </div>
                ) : ideas?.length === 0 ? (
                    <div className="text-center py-20 bg-slate-900/30 border border-dashed border-slate-800 rounded-3xl">
                        <Rocket className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                        <h3 className="text-xl font-medium text-slate-300 mb-2">No ideas yet</h3>
                        <p className="text-slate-500 mb-8">Ready to start your next big thing?</p>
                        <Button variant="outline" onClick={() => setIsModalOpen(true)}>
                            Submit your first idea
                        </Button>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {ideas?.map((idea: any) => (
                            <div key={idea.id} className="group p-6 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-blue-500/50 transition-all hover:shadow-2xl hover:shadow-blue-500/5">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">{idea.title}</h3>
                                    <div className="p-2 bg-slate-800 rounded-lg">
                                        <BarChart3 className="w-4 h-4 text-blue-400" />
                                    </div>
                                </div>
                                <p className="text-slate-400 text-sm line-clamp-3 mb-6 leading-relaxed">
                                    {idea.description}
                                </p>
                                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                                    <div className="flex items-center text-xs text-slate-500">
                                        <Clock className="w-3 h-3 mr-1" />
                                        {new Date(idea.createdAt).toLocaleDateString()}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-xs"
                                            onClick={() => analyzeMutation.mutate(idea.id)}
                                            isLoading={analyzeMutation.isPending && analyzeMutation.variables === idea.id}
                                        >
                                            <Zap className={`w-3 h-3 mr-1 ${idea.latestAnalysis ? 'text-blue-400' : 'text-amber-400'}`} />
                                            {idea.latestAnalysis ? 'Re-analyze' : 'Analyze Now'}
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="text-xs"
                                            onClick={() => handleViewAnalysis(idea)}
                                            disabled={!idea.latestAnalysis}
                                        >
                                            View Analysis
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* Analysis Result Modal */}
            <AnalysisModal
                isOpen={isAnalysisModalOpen}
                onClose={() => setIsAnalysisModalOpen(false)}
                analysis={selectedIdea?.latestAnalysis}
                ideaTitle={selectedIdea?.title || ''}
            />

            {/* New Idea Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
                    <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl p-8 shadow-2xl">
                        <h2 className="text-2xl font-bold text-white mb-6">Submit New Idea</h2>
                        <form onSubmit={handleCreateIdea} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Idea Title</label>
                                <input
                                    type="text"
                                    required
                                    value={newIdea.title}
                                    onChange={(e) => setNewIdea({ ...newIdea, title: e.target.value })}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                                    placeholder="e.g. AI Content Generator for LinkedIn"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Description</label>
                                <textarea
                                    required
                                    rows={4}
                                    value={newIdea.description}
                                    onChange={(e) => setNewIdea({ ...newIdea, description: e.target.value })}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all resize-none"
                                    placeholder="Describe your idea, target audience, and key features..."
                                />
                            </div>
                            <div className="flex gap-4 pt-2">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    className="flex-1"
                                    onClick={() => setIsModalOpen(false)}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    className="flex-1"
                                    isLoading={createMutation.isPending}
                                >
                                    Validate Idea
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
