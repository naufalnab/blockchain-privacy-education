document.addEventListener('DOMContentLoaded', () => {
    const articlesContainer = document.getElementById('articles-grid');
    if (!articlesContainer) return;

    // Render Articles
    if (typeof articles !== 'undefined' && Array.isArray(articles)) {
        articles.forEach(article => {
            const card = document.createElement('div');
            card.className = 'interactive-card bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden flex flex-col h-full';

            card.innerHTML = `
                <div class="h-48 bg-stone-200 relative overflow-hidden group">
                     ${article.img ?
                    `<img src="${article.img}" alt="${article.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">` :
                    `<div class="flex items-center justify-center h-full text-stone-400"><span class="text-4xl">📄</span></div>`
                }
                     <div class="absolute top-4 left-4 bg-teal-600 text-white text-xs font-bold px-2 py-1 rounded shadow-md">
                        ${article.kicker}
                     </div>
                </div>
                <div class="p-6 flex-1 flex flex-col">
                    <div class="flex items-center text-xs text-stone-500 mb-3 space-x-2">
                        <span>⏱ ${article.read}</span>
                        <span>•</span>
                        <div class="flex gap-1">
                            ${article.tags.map(tag => `<span class="bg-stone-100 px-2 py-0.5 rounded text-stone-600">${tag}</span>`).join('')}
                        </div>
                    </div>
                    <h3 class="text-xl font-bold text-stone-900 mb-2 leading-tight group-hover:text-teal-600 transition-colors">
                        ${article.title}
                    </h3>
                    <div class="mt-auto pt-4">
                         <button onclick="openArticle('${article.id}')" 
                            class="w-full text-center py-2 px-4 border border-teal-600 text-teal-700 rounded-lg hover:bg-teal-600 hover:text-white transition-all font-medium text-sm">
                            Baca Selengkapnya
                         </button>
                    </div>
                </div>
            `;
            articlesContainer.appendChild(card);
        });
    }

    // Modal Logic
    const modal = document.createElement('div');
    modal.id = 'article-modal';
    modal.className = 'fixed inset-0 z-[60] hidden';
    modal.innerHTML = `
        <div class="absolute inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity" onclick="closeArticle()"></div>
        <div class="absolute inset-x-0 bottom-0 top-10 sm:inset-y-10 sm:max-w-3xl sm:mx-auto bg-white sm:rounded-2xl overflow-hidden flex flex-col shadow-2xl transform transition-transform duration-300 translate-y-full sm:translate-y-10" id="modal-panel">
            <div class="flex justify-between items-center p-4 border-b border-stone-100 bg-stone-50/80 backdrop-blur sticky top-0 z-10">
                <span class="text-xs font-bold text-teal-600 uppercase tracking-wider" id="modal-kicker">KICKER</span>
                <button onclick="closeArticle()" class="p-2 hover:bg-stone-200 rounded-full transition-colors">
                    <svg class="w-6 h-6 text-stone-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
            <div class="flex-1 overflow-y-auto p-6 sm:p-10 prose prose-stone max-w-none" id="modal-content">
                <!-- Content injected here -->
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Global Functions for modal
    window.openArticle = function (id) {
        const article = articles.find(a => a.id === id);
        if (!article) return;

        document.getElementById('modal-kicker').textContent = article.kicker;

        // Add title and metadata to content
        const contentHTML = `
            <h1 class="mb-4">${article.title}</h1>
            <img src="${article.img}" class="w-full h-64 sm:h-80 object-cover rounded-xl mb-8 shadow-sm">
            ${article.content}
        `;
        document.getElementById('modal-content').innerHTML = contentHTML;

        // Show Modal
        const modalEl = document.getElementById('article-modal');
        const modalPanel = document.getElementById('modal-panel');

        modalEl.classList.remove('hidden');
        // Small delay to allow display flex to apply before transition
        setTimeout(() => {
            modalPanel.classList.remove('translate-y-full', 'sm:translate-y-10'); // Reset transform
            modalPanel.classList.add('translate-y-0');
        }, 10);
        document.body.style.overflow = 'hidden'; // Lock scroll
    };

    window.closeArticle = function () {
        const modalEl = document.getElementById('article-modal');
        const modalPanel = document.getElementById('modal-panel');

        modalPanel.classList.remove('translate-y-0');
        modalPanel.classList.add('translate-y-full', 'sm:translate-y-10'); // Fallback

        setTimeout(() => {
            modalEl.classList.add('hidden');
            document.body.style.overflow = ''; // Unlock scroll
        }, 300);
    };
});
