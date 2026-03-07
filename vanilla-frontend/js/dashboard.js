document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    const welcomeText = document.getElementById('welcomeText');
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');
    const ideasGrid = document.getElementById('ideasGrid');
    const emptyState = document.getElementById('emptyState');

    if (welcomeText && userData.fullName) {
        welcomeText.textContent = `Welcome back, ${userData.fullName.split(' ')[0]}!`;
    }
    if (userName) userName.textContent = userData.fullName || 'User';
    if (userEmail) userEmail.textContent = userData.email || '';

    // Logout
    document.getElementById('logoutBtn')?.addEventListener('click', () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'index.html';
    });

    // Load Ideas
    async function loadIdeas() {
        try {
            const response = await window.api.ideas.getAll();
            renderIdeas(response.content || []);
        } catch (err) {
            console.error('Failed to load ideas', err);
            ideasGrid.innerHTML = '<p class="text-error">Failed to load ideas. Please try again.</p>';
        }
    }

    function renderIdeas(ideas) {
        ideasGrid.innerHTML = '';
        if (ideas.length === 0) {
            emptyState.classList.remove('hidden');
            return;
        }
        emptyState.classList.add('hidden');

        ideas.forEach(idea => {
            const card = document.createElement('div');
            card.className = 'idea-card animate-fade-up';
            card.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                    <h3 class="gradient-text" style="flex: 1; margin-right: 1rem;">${idea.title}</h3>
                    <div style="display: flex; gap: 0.5rem;">
                        <div style="padding: 0.5rem; background: rgba(59, 130, 246, 0.1); border-radius: 8px;">
                            <i data-lucide="bar-chart-3" style="width: 16px; height: 16px; color: var(--primary);"></i>
                        </div>
                        <button class="delete-btn" data-id="${idea.id}" title="Delete Idea">
                            <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i>
                        </button>
                    </div>
                </div>
                <p>${idea.description}</p>
                <div class="idea-footer">
                    <span style="font-size: 0.75rem; color: var(--text-muted);">
                        <i data-lucide="clock" style="width: 12px; height: 12px; vertical-align: middle; margin-right: 4px;"></i>
                        ${new Date(idea.createdAt).toLocaleDateString()}
                    </span>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn btn-outline btn-sm analyze-btn" data-id="${idea.id}" style="padding: 0.4rem 0.8rem; font-size: 0.75rem;">
                            <i data-lucide="zap" style="width: 12px; height: 12px; color: ${idea.latestAnalysis ? '#60a5fa' : '#fbbf24'}"></i>
                            ${idea.latestAnalysis ? 'Re-analyze' : 'Analyze'}
                        </button>
                        <button class="btn btn-primary btn-sm view-btn" data-id="${idea.id}" style="padding: 0.4rem 0.8rem; font-size: 0.75rem;" ${!idea.latestAnalysis ? 'disabled' : ''}>
                            View Result
                        </button>
                    </div>
                </div>
            `;
            ideasGrid.appendChild(card);
        });
        lucide.createIcons();

        // Attach listeners to buttons
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = e.currentTarget.dataset.id;
                if (confirm('Are you sure you want to delete this idea? This cannot be undone.')) {
                    try {
                        await window.api.ideas.delete(id);
                        loadIdeas(); // Refresh grid
                    } catch (err) {
                        alert('Failed to delete idea: ' + err.message);
                    }
                }
            });
        });

        document.querySelectorAll('.analyze-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = e.currentTarget.dataset.id;
                btn.disabled = true;
                btn.innerHTML = '<i class="spin-loader"></i> Analyzing...';
                try {
                    await window.api.ideas.analyze(id);
                    loadIdeas();
                } catch (err) {
                    alert(err.message);
                    loadIdeas();
                }
            });
        });

        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                const idea = ideas.find(i => i.id == id);
                if (idea && idea.latestAnalysis) {
                    showAnalysisModal(idea);
                }
            });
        });
    }

    // Modal Logic
    const modalOverlay = document.getElementById('modalOverlay');
    const newIdeaBtn = document.getElementById('newIdeaBtn');
    const closeModal = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');
    const ideaForm = document.getElementById('ideaForm');

    window.openNewIdeaModal = () => modalOverlay.classList.remove('hidden');
    newIdeaBtn?.addEventListener('click', openNewIdeaModal);

    [closeModal, cancelBtn].forEach(btn => {
        btn?.addEventListener('click', () => modalOverlay.classList.add('hidden'));
    });

    ideaForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = document.getElementById('ideaTitle').value;
        const description = document.getElementById('ideaDesc').value;

        try {
            const newIdea = await window.api.ideas.create({ title, description });
            modalOverlay.classList.add('hidden');
            ideaForm.reset();
            // Automatically trigger analysis
            await window.api.ideas.analyze(newIdea.id);
            loadIdeas();
        } catch (err) {
            alert(err.message);
        }
    });

    loadIdeas();
});

function showAnalysisModal(idea) {
    const analysisOverlay = document.getElementById('analysisOverlay');
    const analysisContent = document.getElementById('analysisContent');
    const analysisTitle = document.getElementById('analysisTitle');

    analysisTitle.textContent = `Analysis: ${idea.title}`;

    const analysis = idea.latestAnalysis;

    const getColorClass = (score) => {
        if (score >= 80) return 'high';
        if (score >= 50) return 'medium';
        return 'low';
    };

    let swotContent = '';
    if (analysis.swotAnalysis && analysis.swotAnalysis.length > 0) {
        const positives = analysis.swotAnalysis.filter(s => s.type === 'STRENGTH' || s.type === 'OPPORTUNITY');
        const improvements = analysis.swotAnalysis.filter(s => s.type === 'WEAKNESS' || s.type === 'THREAT');

        swotContent = `
            <div class="swot-grid">
                ${positives.length > 0 ? `
                <div class="strengths-box mt-4">
                    <h4><i data-lucide="check-circle" style="width: 20px;"></i> Strengths & Opportunities</h4>
                    ${positives.map(s => `
                        <div class="suggestion-item">
                            <span style="color: var(--text-muted); font-size: 0.9rem;"><strong>${s.type}:</strong> ${s.content}</span>
                        </div>
                    `).join('')}
                </div>` : ''}
                
                ${improvements.length > 0 ? `
                <div class="suggestions-box mt-4">
                    <h4><i data-lucide="alert-triangle" style="width: 20px;"></i> Suggestions for Improvement</h4>
                    ${improvements.map(s => `
                        <div class="suggestion-item-warning">
                            <span style="color: var(--text-muted); font-size: 0.9rem;"><strong>${s.type}:</strong> ${s.content}</span>
                        </div>
                    `).join('')}
                </div>` : ''}
            </div>
        `;
    }

    analysisContent.innerHTML = `
        <div class="analysis-grid">
            <div class="score-card">
                <h4>Overall Score</h4>
                <div class="score-value">${analysis.opportunityScore}%</div>
                <div class="progress-container" style="max-width: 200px; margin: 0.5rem auto 0;">
                    <div class="progress-bar ${getColorClass(analysis.opportunityScore)}" style="width: ${analysis.opportunityScore}%"></div>
                </div>
            </div>
            
            <div class="recommendation-box" style="margin-top: 0; display: flex; align-items: center; justify-content: space-between;">
                <div>
                    <h4 style="margin: 0; font-size: 0.9rem; text-transform: uppercase;">Verdict</h4>
                    <p style="font-size: 1.25rem; font-weight: 700; color: white;">${analysis.verdict}</p>
                </div>
                <i data-lucide="scale" style="width: 32px; height: 32px; color: var(--accent); opacity: 0.5;"></i>
            </div>

            <div class="detail-cards">
                <div class="detail-item">
                    <h5>Trend</h5>
                    <div class="score-header">
                        <span class="score-num">${analysis.trendScore}/100</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar ${getColorClass(analysis.trendScore)}" style="width: ${analysis.trendScore}%"></div>
                    </div>
                </div>
                <div class="detail-item">
                    <h5>Competition</h5>
                    <div class="score-header">
                        <span class="score-num">${analysis.competitionScore}/100</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar ${getColorClass(analysis.competitionScore)}" style="width: ${analysis.competitionScore}%"></div>
                    </div>
                </div>
                <div class="detail-item">
                    <h5>Gap</h5>
                    <div class="score-header">
                        <span class="score-num">${analysis.gapScore}/100</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar ${getColorClass(analysis.gapScore)}" style="width: ${analysis.gapScore}%"></div>
                    </div>
                </div>
                <div class="detail-item">
                    <h5>Uniqueness</h5>
                    <div class="score-header">
                        <span class="score-num">${analysis.uniquenessScore}/100</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar ${getColorClass(analysis.uniquenessScore)}" style="width: ${analysis.uniquenessScore}%"></div>
                    </div>
                </div>
            </div>
            
            ${swotContent}
        </div>
    `;

    lucide.createIcons();
    analysisOverlay.classList.remove('hidden');
}

window.closeAnalysis = () => {
    document.getElementById('analysisOverlay').classList.add('hidden');
};
