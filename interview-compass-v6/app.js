(() => {
  const data = window.APP_DATA || { roles: [], modules: {}, codingQuestions: [], nav: [] };

  const state = {
    flags: loadJSON('ic_flags', []),
    notes: loadJSON('ic_notes', {}),
    transcripts: loadJSON('ic_transcripts', []),
    mindmap: loadJSON('ic_mindmap', createDefaultMindmap()),
    selectedMindmapNodeId: null,
  };

  const els = {};
  let currentPanel = 'dashboard';
  let currentRole = data.roles[0]?.id || 'sde';
  let currentModuleId = data.modules?.[currentRole]?.[0]?.id || '';
  let currentQuestion = null;
  let currentLanguage = 'javascript';
  let currentCodingQuestion = data.codingQuestions?.[0] || null;
  let pyodideReady = null;

  const panelMeta = {
    dashboard: {
      title: '总览',
      subtitle: '所有模块并列展示，用户需要什么就点什么。',
      tips: ['先从总览选择入口，再进入对应工作区。', '右侧会显示最近收藏、摘要和当前页面提示。', '更适合第一次打开网站时快速扫一遍结构。'],
    },
    resume: {
      title: '简历诊断',
      subtitle: '公司、岗位、JD、简历同屏分析，先做简历深挖，再做面试准备。',
      tips: ['JD 粘贴得越完整，分析结果越接近真实面试追问。', '简历内容尽量保留量化结果和关键技术名词。', '分析后先改简历，再去做模拟面试。'],
    },
    knowledge: {
      title: '知识库',
      subtitle: '按岗位线看完整技术栈，中间阅读，右侧同步写备忘录。',
      tips: ['先选岗位线，再搜模块或直接点击模块。', '每个模块都适合记录“不会的点、容易忘的点、追问题”。', '答题时记得从原理、场景、边界三个层次组织回答。'],
    },
    interview: {
      title: '模拟面试',
      subtitle: '随机抽题、语音播报、语音输入、严格评分与原始记录。',
      tips: ['先给结论，再讲原理、例子和 trade-off。', '评分会保留你的原始回答摘要，不会自动改写。', '语音识别依赖浏览器支持，失败时可以直接打字。'],
    },
    coding: {
      title: '算法练习',
      subtitle: '高频题单、模式筛选、JavaScript / Python 样例运行。',
      tips: ['先讲思路，再落代码，更贴近真实面试。', '建议按题型模式刷，而不是完全随机刷题。', '运行结果主要用于样例验证，不等于完整在线判题。'],
    },
    mindmap: {
      title: '思维导图',
      subtitle: '用结构化知识树整理自己的复习框架。',
      tips: ['把零散知识点挂在同一个父主题下面，复习更高效。', '节点说明里适合写“为什么”和“最容易忘的边界”。', '这里更强调复习整理，而不是复杂绘图。'],
    },
  };

  const logoMap = {
    mysql: 'https://cdn.simpleicons.org/mysql/4479A1',
    redis: 'https://cdn.simpleicons.org/redis/DC382D',
    sql: 'https://cdn.simpleicons.org/postgresql/4169E1',
    kafka: 'https://cdn.simpleicons.org/apachekafka/231F20',
    spark: 'https://cdn.simpleicons.org/apachespark/E25A1C',
    flink: 'https://cdn.simpleicons.org/apacheflink/E6526F',
    airflow: 'https://cdn.simpleicons.org/apacheairflow/017CEE',
    python: 'https://cdn.simpleicons.org/python/3776AB',
    java: 'https://cdn.simpleicons.org/openjdk/000000',
    pytorch: 'https://cdn.simpleicons.org/pytorch/EE4C2C',
    docker: 'https://cdn.simpleicons.org/docker/2496ED',
    kubernetes: 'https://cdn.simpleicons.org/kubernetes/326CE5',
    tensorflow: 'https://cdn.simpleicons.org/tensorflow/FF6F00',
    javascript: 'https://cdn.simpleicons.org/javascript/F7DF1E',
    react: 'https://cdn.simpleicons.org/react/61DAFB',
    rag: 'https://cdn.simpleicons.org/elasticsearch/005571',
    agent: 'https://cdn.simpleicons.org/openai/412991',
    llm: 'https://cdn.simpleicons.org/openai/412991',
    transformer: 'https://cdn.simpleicons.org/huggingface/FFD21E',
    lora: 'https://cdn.simpleicons.org/huggingface/FFD21E',
    dpo: 'https://cdn.simpleicons.org/huggingface/FFD21E',
    sft: 'https://cdn.simpleicons.org/huggingface/FFD21E',
    ragas: 'https://cdn.simpleicons.org/huggingface/FFD21E',
    linux: 'https://cdn.simpleicons.org/linux/FCC624',
    http: 'https://cdn.simpleicons.org/httpie/73DC8C',
    tcp: 'https://cdn.simpleicons.org/cloudflare/F38020',
    tableau: 'https://cdn.simpleicons.org/tableau/E97627',
    excel: 'https://cdn.simpleicons.org/microsoftexcel/217346',
  };

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    grabElements();
    renderSidebar();
    renderDashboard();
    renderRoleOptions();
    renderKnowledgeRoleChips();
    renderModuleList();
    renderKnowledgeMain();
    loadNoteForCurrentModule();
    renderTranscriptList();
    renderCodingList();
    renderMindmap();
    renderSavedFeed();
    updateSessionCounters();
    bindEvents();
    openPanel('dashboard');
  }

  function grabElements() {
    [
      'sideNav','quickList','flagCount','noteCount','transcriptCount','pageTitle','pageSubtitle','globalSearch','searchPopover',
      'toggleSidebarBtn','dashboardCards','roleTiles','companyInput','roleInput','jdInput','resumeInput','fillDemoResume',
      'runResumeAnalysis','resumeScorePanel','resumeQuestionPanel','knowledgeRoleChips','knowledgeSearch','moduleList',
      'knowledgeMain','moduleNote','saveNoteBtn','interviewRoleSelect','nextQuestionBtn','interviewQuestionCard',
      'speakQuestionBtn','voiceAnswerBtn','flagQuestionBtn','answerInput','clearAnswerBtn','evaluateAnswerBtn',
      'feedbackCard','transcriptList','codingSearch','codingDifficultyFilter','codingList','codingMeta','languageToggle',
      'runCodeBtn','codeEditor','sampleInput','sampleOutput','mindmapTree','mindmapLabel','mindmapParent','mindmapNote',
      'saveMindmapNodeBtn','deleteMindmapNodeBtn','resetMindmapBtn','addMindmapNodeBtn','dashboardSaved','railTips'
    ].forEach((id) => { els[id] = document.getElementById(id); });
    els.sidebar = document.querySelector('.sidebar');
    els.defaultRail = document.getElementById('rail-default');
    els.knowledgeRail = document.getElementById('rail-knowledge');
  }

  function bindEvents() {
    document.addEventListener('click', handleDocumentClick);

    els.toggleSidebarBtn?.addEventListener('click', () => {
      els.sidebar.classList.toggle('open');
    });

    els.globalSearch?.addEventListener('input', handleSearchInput);
    els.globalSearch?.addEventListener('focus', handleSearchInput);

    els.fillDemoResume?.addEventListener('click', fillDemoResume);
    els.runResumeAnalysis?.addEventListener('click', analyzeResume);

    els.knowledgeSearch?.addEventListener('input', renderModuleList);
    els.saveNoteBtn?.addEventListener('click', saveCurrentNote);
    els.moduleNote?.addEventListener('input', debounce(saveCurrentNote, 500));

    els.nextQuestionBtn?.addEventListener('click', pickInterviewQuestion);
    els.speakQuestionBtn?.addEventListener('click', speakCurrentQuestion);
    els.voiceAnswerBtn?.addEventListener('click', startVoiceInput);
    els.flagQuestionBtn?.addEventListener('click', flagCurrentQuestion);
    els.clearAnswerBtn?.addEventListener('click', () => { els.answerInput.value = ''; });
    els.evaluateAnswerBtn?.addEventListener('click', evaluateCurrentAnswer);

    els.codingSearch?.addEventListener('input', renderCodingList);
    els.codingDifficultyFilter?.addEventListener('change', renderCodingList);
    els.runCodeBtn?.addEventListener('click', runSampleCode);

    els.roleInput?.addEventListener('change', (e) => { currentRole = e.target.value; });
    els.interviewRoleSelect?.addEventListener('change', (e) => { currentRole = e.target.value; });

    els.addMindmapNodeBtn?.addEventListener('click', clearMindmapForm);
    els.resetMindmapBtn?.addEventListener('click', resetMindmap);
    els.saveMindmapNodeBtn?.addEventListener('click', saveMindmapNode);
    els.deleteMindmapNodeBtn?.addEventListener('click', deleteMindmapNode);
  }

  function handleDocumentClick(e) {
    const openPanelBtn = e.target.closest('[data-open-panel]');
    if (openPanelBtn) {
      openPanel(openPanelBtn.dataset.openPanel);
      return;
    }

    const navBtn = e.target.closest('[data-nav-panel]');
    if (navBtn) {
      openPanel(navBtn.dataset.navPanel);
      return;
    }

    const quickRoleBtn = e.target.closest('[data-role-open]');
    if (quickRoleBtn) {
      currentRole = quickRoleBtn.dataset.roleOpen;
      currentModuleId = data.modules[currentRole][0].id;
      openPanel('knowledge');
      renderKnowledgeRoleChips();
      renderModuleList();
      renderKnowledgeMain();
      loadNoteForCurrentModule();
      return;
    }

    const moduleBtn = e.target.closest('[data-module-id]');
    if (moduleBtn) {
      currentModuleId = moduleBtn.dataset.moduleId;
      renderModuleList();
      renderKnowledgeMain();
      loadNoteForCurrentModule();
      return;
    }

    const roleChip = e.target.closest('[data-knowledge-role]');
    if (roleChip) {
      currentRole = roleChip.dataset.knowledgeRole;
      currentModuleId = data.modules[currentRole][0].id;
      renderKnowledgeRoleChips();
      renderModuleList();
      renderKnowledgeMain();
      loadNoteForCurrentModule();
      return;
    }

    const codeItem = e.target.closest('[data-code-id]');
    if (codeItem) {
      const id = Number(codeItem.dataset.codeId);
      currentCodingQuestion = data.codingQuestions.find(item => item.id === id) || currentCodingQuestion;
      renderCodingList();
      return;
    }

    const langBtn = e.target.closest('[data-lang]');
    if (langBtn) {
      currentLanguage = langBtn.dataset.lang;
      document.querySelectorAll('.lang-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.lang === currentLanguage));
      fillCodeTemplate();
      return;
    }

    const searchBtn = e.target.closest('[data-search-target]');
    if (searchBtn) {
      handleSearchSelection(searchBtn.dataset.searchType, searchBtn.dataset.searchTarget, searchBtn.dataset.searchRole || '');
      return;
    }

    const mindNode = e.target.closest('[data-mindmap-id]');
    if (mindNode) {
      selectMindmapNode(mindNode.dataset.mindmapId);
      return;
    }

    if (!e.target.closest('.search-box')) {
      els.searchPopover.classList.add('hidden');
    }
  }

  function renderSidebar() {
    els.sideNav.innerHTML = data.nav.map((item) => `
      <button class="side-nav-btn" type="button" data-nav-panel="${item.id}">
        <span class="icon">${escapeHtml(item.icon)}</span>
        <span>
          <span class="label">${escapeHtml(item.label.replace(' + ', ' / '))}</span>
          <span class="sub">${escapeHtml(shortNavDesc(item.id))}</span>
        </span>
      </button>
    `).join('');

    els.quickList.innerHTML = data.roles.map(role => `
      <button class="quick-btn" type="button" data-role-open="${role.id}">${escapeHtml(role.name)}</button>
    `).join('');
  }

  function shortNavDesc(id) {
    const map = {
      dashboard: '看全局结构',
      resume: '先做 JD 对齐',
      'resume-lab': '先做 JD 对齐',
      knowledge: '知识库与备忘录',
      interview: '随机抽题与评分',
      coding: '高频算法练习',
      mindmap: '整理知识体系',
    };
    return map[id] || '打开模块';
  }

  function openPanel(panelId) {
    if (panelId === 'resume-lab') panelId = 'resume';
    currentPanel = panelId;
    document.querySelectorAll('.panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${panelId}`);
    });
    document.querySelectorAll('.side-nav-btn').forEach((btn) => {
      const target = btn.dataset.navPanel === 'resume-lab' ? 'resume' : btn.dataset.navPanel;
      btn.classList.toggle('active', target === panelId);
    });
    const meta = panelMeta[panelId] || panelMeta.dashboard;
    els.pageTitle.textContent = meta.title;
    els.pageSubtitle.textContent = meta.subtitle;
    renderRightRailTips(meta.tips || []);
    els.defaultRail.classList.toggle('active', panelId !== 'knowledge');
    els.knowledgeRail.classList.toggle('active', panelId === 'knowledge');
    els.sidebar.classList.remove('open');
  }

  function renderDashboard() {
    const cards = [
      { panel: 'resume', title: '简历诊断', desc: '把 JD、简历和目标岗位放在一屏里分析。' },
      { panel: 'knowledge', title: '知识库 + 备忘录', desc: '左边选模块，中间学知识，右边记笔记。' },
      { panel: 'interview', title: '模拟面试', desc: '抽题、语音、评分、记录都在同一个工作区。' },
      { panel: 'coding', title: '算法练习', desc: '从常考题单里筛选题目并直接运行样例。' },
      { panel: 'mindmap', title: '思维导图', desc: '用结构化节点整理自己的知识框架。' },
      { panel: 'knowledge', title: '按岗位线学习', desc: 'SDE / Data / AI 六条岗位线同步覆盖。' },
    ];
    els.dashboardCards.innerHTML = cards.map((item) => `
      <button class="launch-card" type="button" data-open-panel="${item.panel}">
        <strong>${escapeHtml(item.title)}</strong>
        <span>${escapeHtml(item.desc)}</span>
      </button>
    `).join('');

    els.roleTiles.innerHTML = data.roles.map((role) => {
      const modules = data.modules[role.id] || [];
      const conceptCount = modules.reduce((sum, m) => sum + (m.concepts?.length || 0), 0);
      return `
        <button class="role-tile" type="button" data-role-open="${role.id}">
          <strong>${escapeHtml(role.name)}</strong>
          <span>${escapeHtml(role.desc)}</span>
          <span class="subline">${modules.length} 个模块 · ${conceptCount}+ 概念卡</span>
        </button>
      `;
    }).join('');
  }

  function renderRoleOptions() {
    els.roleInput.innerHTML = data.roles.map(role => `<option value="${role.id}">${escapeHtml(role.name)}</option>`).join('');
    els.interviewRoleSelect.innerHTML = data.roles.map(role => `<option value="${role.id}">${escapeHtml(role.name)}</option>`).join('');
    els.roleInput.value = currentRole;
    els.interviewRoleSelect.value = currentRole;
  }

  function renderKnowledgeRoleChips() {
    els.knowledgeRoleChips.innerHTML = data.roles.map(role => `
      <button class="role-pill ${role.id === currentRole ? 'active' : ''}" type="button" data-knowledge-role="${role.id}">${escapeHtml(role.name)}</button>
    `).join('');
  }

  function renderModuleList() {
    const query = (els.knowledgeSearch.value || '').trim().toLowerCase();
    const modules = (data.modules[currentRole] || []).filter((module) => {
      const haystack = `${module.title} ${module.summary} ${(module.search || []).join(' ')}`.toLowerCase();
      return !query || haystack.includes(query);
    });

    if (!modules.length) {
      els.moduleList.innerHTML = '<div class="empty-state">没有找到匹配模块。</div>';
      return;
    }
    if (!modules.some(module => module.id === currentModuleId)) {
      currentModuleId = modules[0].id;
    }

    els.moduleList.innerHTML = modules.map(module => `
      <button class="module-btn ${module.id === currentModuleId ? 'active' : ''}" type="button" data-module-id="${module.id}">
        <span class="module-title"><strong>${escapeHtml(module.title)}</strong></span>
        <span class="module-meta">${escapeHtml(module.summary)}</span>
      </button>
    `).join('');
  }

  function renderKnowledgeMain() {
    const module = findModuleById(currentModuleId);
    if (!module) {
      els.knowledgeMain.innerHTML = '<div class="empty-state">请选择一个模块。</div>';
      return;
    }
    const roleName = data.roles.find(r => r.id === currentRole)?.name || '';
    const logos = getModuleLogos(module).slice(0, 6);
    els.knowledgeMain.innerHTML = `
      <div class="knowledge-head">
        <div>
          <span class="eyebrow">${escapeHtml(roleName)}</span>
          <h3>${escapeHtml(module.title)}</h3>
          <p class="knowledge-copy">${escapeHtml(module.summary)}</p>
        </div>
        <div class="tag-row">
          ${(module.search || []).slice(0, 6).map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join('')}
        </div>
      </div>

      <div class="logo-grid">
        ${logos.map(item => `
          <div class="logo-chip">
            <img src="${item.src}" alt="${escapeHtml(item.label)}" loading="lazy" />
            <span>${escapeHtml(item.label)}</span>
          </div>
        `).join('')}
      </div>

      <div class="visual-strip">
        ${(module.visual || []).map(item => `
          <div class="visual-box">
            <strong>${escapeHtml(item.title)}</strong>
            <div>${escapeHtml(item.desc)}</div>
          </div>
        `).join('')}
      </div>

      <div class="section-block">
        <h4>高频概念</h4>
        <div class="concept-grid">
          ${(module.concepts || []).map(([title, desc]) => `
            <div class="concept-card">
              <strong>${escapeHtml(title)}</strong>
              <p>${escapeHtml(desc)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="section-block">
        <h4>常考问答</h4>
        <div class="qa-grid">
          ${(module.qa || []).map(([q, a]) => `
            <div class="qa-card">
              <strong>${escapeHtml(q)}</strong>
              <p>${escapeHtml(a)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="section-block">
        <h4>答题提醒</h4>
        <div class="qa-grid">
          ${(module.checklist || []).map(item => `
            <div class="check-card">
              <strong>提醒</strong>
              <p>${escapeHtml(item)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function getModuleLogos(module) {
    const labels = [module.title, ...(module.search || [])].join(' ').toLowerCase();
    const matches = Object.keys(logoMap).filter(key => labels.includes(key));
    const selected = matches.length ? matches : ['python', 'sql', 'mysql', 'redis'];
    return selected.map(key => ({ label: key.toUpperCase(), src: logoMap[key] }));
  }

  function loadNoteForCurrentModule() {
    if (els.moduleNote) els.moduleNote.value = state.notes[currentModuleId] || '';
  }

  function saveCurrentNote() {
    if (!currentModuleId || !els.moduleNote) return;
    state.notes[currentModuleId] = els.moduleNote.value;
    persist('ic_notes', state.notes);
    updateSessionCounters();
    renderSavedFeed();
  }

  function fillDemoResume() {
    els.companyInput.value = 'ByteDance';
    els.roleInput.value = 'ai-core';
    currentRole = 'ai-core';
    els.jdInput.value = '负责大模型训练与迭代优化，涵盖数据构建、指令微调、偏好优化、评测体系、推理性能优化、多模态与安全对齐。要求熟悉 Transformer、SFT/LoRA、DPO/RLHF、RAG、Eval、Python 与分布式训练。';
    els.resumeInput.value = '教育：Northwestern University，Engineering Sciences and Applied Mathematics 硕士；North China University of Technology，信息与计算科学本科。\n实习：字节跳动大模型训练 / 智能化治理方向，负责 LLM 评测、Agent 路由、多模态审核、RAG 与训练迭代。\n项目：1）LLM-as-a-Judge 自动评分，准确率从 67% 提升到 94%；2）AI Avatar 客服多 Agent 路由，复杂问答准确率 89.6%；3）SFT 文档治理系统，日处理 8000+ PDF。\n技能：Python、SQL、PyTorch、Transformers、LoRA、DPO、RAG、A/B Testing、Prompt Engineering。';
  }

  function analyzeResume() {
    const company = els.companyInput.value.trim();
    const roleId = els.roleInput.value;
    const jd = els.jdInput.value.trim();
    const resume = els.resumeInput.value.trim();
    if (!jd || !resume) {
      els.resumeScorePanel.innerHTML = '<div class="empty-state">请至少填写 JD 和简历内容，再开始分析。</div>';
      return;
    }
    const score = scoreResume(roleId, jd, resume);
    const roleName = data.roles.find(r => r.id === roleId)?.name || roleId;

    els.resumeScorePanel.innerHTML = `
      <div class="score-summary">
        <div class="big-score"><strong>${score.total}</strong><span>/ 100</span></div>
        <div class="score-grid">
          ${score.breakdown.map(item => `
            <div class="score-chip">
              <div>${escapeHtml(item.label)}</div>
              <strong>${item.score}</strong>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="analysis-sections">
        <div class="analysis-block">
          <h4>匹配判断</h4>
          <ul>
            <li>目标公司：${escapeHtml(company || '未填写')} · 目标岗位：${escapeHtml(roleName)}</li>
            <li>${escapeHtml(score.summary)}</li>
          </ul>
        </div>
        <div class="analysis-block"><h4>优势</h4><ul>${score.strengths.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div>
        <div class="analysis-block"><h4>短板</h4><ul>${score.weaknesses.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div>
        <div class="analysis-block"><h4>建议</h4><ul>${score.suggestions.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div>
      </div>
    `;

    const questions = buildResumeQuestions(roleId, jd, resume);
    els.resumeQuestionPanel.innerHTML = `
      <div class="section-title-row compact"><div><h3>基于简历与 JD 的深挖问题</h3><p>直接拿去模拟面试即可。</p></div></div>
      <div class="question-suggest-grid">
        ${questions.map((q, idx) => `<div class="question-suggest-item"><strong>Q${idx + 1}.</strong> ${escapeHtml(q)}</div>`).join('')}
      </div>
    `;
  }

  function scoreResume(roleId, jd, resume) {
    const text = `${jd}\n${resume}`.toLowerCase();
    const roleKeywordMap = {
      sde: ['mysql','redis','tcp','http','系统设计','mq','linux','并发','java','sql'],
      da: ['sql','ab','指标','留存','漏斗','统计','excel','tableau','business','cohort'],
      ds: ['machine learning','xgboost','auc','feature','实验','因果','模型','python'],
      de: ['spark','flink','kafka','airflow','数仓','etl','sql','数据质量','cdc'],
      'ai-app': ['rag','agent','prompt','eval','tool','safety','embedding','rerank'],
      'ai-core': ['transformer','lora','dpo','sft','pytorch','eval','inference','多模态','attention']
    };
    const roleKeywords = roleKeywordMap[roleId] || [];
    const matchCount = roleKeywords.filter(k => text.includes(k.toLowerCase())).length;

    const education = /master|硕士|phd|博士|northwestern|本科/.test(text) ? 16 : 10;
    const internship = /intern|实习|byte|amazon|alibaba|研究/.test(text) ? 18 : 10;
    const projects = /项目|project|系统|平台|pipeline|agent|rag|训练/.test(text) ? 18 : 10;
    const metrics = /%|提升|降低|准确率|qps|million|万|kpi|latency/.test(text) ? 18 : 9;
    const stack = Math.min(24, 8 + matchCount * 2);
    const clarity = /负责|实现|设计|优化|评测|构建|上线/.test(text) ? 12 : 7;
    const total = Math.min(100, education + internship + projects + metrics + stack + clarity);

    const strengths = [];
    const weaknesses = [];
    const suggestions = [];

    if (education >= 16) strengths.push('教育背景较强，能够为基础理论、研究能力或学习能力提供背书。');
    if (internship >= 18) strengths.push('简历里出现了较强的实习或项目实战痕迹，容易在“做过什么”层面建立可信度。');
    if (metrics >= 18) strengths.push('有量化结果，能让项目价值更可验证，而不是停留在“做了”层面。');
    if (stack >= 18) strengths.push('与目标岗位关键词重合度较高，说明方向较聚焦。');

    if (stack < 16) weaknesses.push('与目标岗位的关键技术栈匹配度还不够，容易在追问时显得覆盖面不足。');
    if (metrics < 14) weaknesses.push('量化成果偏少，项目亮点不够“硬”，面试官难以判断真实影响。');
    if (!/为什么|难点|trade-off|权衡|问题/.test(text)) weaknesses.push('简历更像“做了什么”，但缺少“为什么这样做、有什么权衡”的痕迹。');
    if (!/leader|owner|独立|主导|负责/.test(text)) weaknesses.push('主导性表述不足，面试中容易被追问你到底具体负责了哪一部分。');

    suggestions.push('每段经历尽量改成“背景 - 动作 - 结果 - 权衡”四段式，避免流水账。');
    suggestions.push('把与目标岗位最相关的关键词前置到项目首句，确保简历在 10 秒内能被扫到重点。');
    if (metrics < 14) suggestions.push('补充更硬的指标，例如准确率、时延、吞吐、成本节省、留存或效率提升。');
    if (stack < 16) suggestions.push('补齐目标岗位技术栈中的短板关键词，尤其是 JD 里反复出现的能力。');
    suggestions.push('提前准备每个项目的“最难点”“失败经验”“trade-off”“如果重做会怎么改”。');

    return {
      total,
      breakdown: [
        { label: '教育背景', score: education },
        { label: '实习经历', score: internship },
        { label: '项目深度', score: projects },
        { label: '量化结果', score: metrics },
        { label: '技术匹配', score: stack },
        { label: '表述清晰度', score: clarity },
      ],
      summary: total >= 82
        ? '整体竞争力较强，面试重点会转向项目真实性、技术深度和边界追问。'
        : total >= 68
        ? '具备一定竞争力，但还需要明显强化岗位对齐和项目表述说服力。'
        : '当前简历处于可投但不够稳的状态，建议先补齐岗位匹配与项目量化。',
      strengths: strengths.length ? strengths : ['目前亮点还不够集中，建议先突出一到两个最能代表自己的项目。'],
      weaknesses: weaknesses.length ? weaknesses : ['没有明显短板，但仍建议补充更多权衡与失败复盘。'],
      suggestions,
    };
  }

  function buildResumeQuestions(roleId, jd, resume) {
    const text = `${jd}\n${resume}`;
    const base = [
      '请挑一个与你目标岗位最相关的项目，按“背景—目标—方案—结果—复盘”完整讲一遍。',
      '这个项目里最难的技术问题是什么？你最后如何定位并解决？',
      '如果今天让你重做一次这个项目，你会优先改哪三个地方？为什么？'
    ];
    const roleSpecific = {
      sde: ['你项目中的高并发场景具体是什么？当时如何做缓存、限流、幂等和降级？','你写过的最复杂 SQL / 接口 / 系统设计是什么？为什么这么设计？'],
      da: ['你做指标分析时如何保证口径统一？如果业务方质疑结论，你怎么自证？','请讲一个你做过的 A/B 测试，从指标设计到结果解释的全链路。'],
      ds: ['你上线过的模型如何监控？线上线下不一致时你如何排查？','请讲一个你做特征工程或模型选择的 trade-off。'],
      de: ['你做过的数仓分层或数据管道里，最容易出问题的环节是什么？','你如何处理补数、回刷和幂等问题？'],
      'ai-app': ['请讲一个 RAG 或 Agent 项目，效果不好时你如何做误差分析？','你如何防 prompt injection 或危险工具调用？'],
      'ai-core': ['你项目里为什么选择 LoRA / DPO / 某种训练策略？有没有替代方案？','你的评测体系怎么做，如何证明不是模型在“碰运气”？'],
    };
    const dynamic = [];
    if (/llm|rag|agent|transformer|lora|dpo/i.test(text)) dynamic.push('你提到的大模型项目里，数据构建、训练、评测、上线这四个环节哪个最难，为什么？');
    if (/sql|spark|flink|kafka|warehouse|数仓/i.test(text)) dynamic.push('你数据链路里最影响稳定性的点是什么？当时用什么指标做监控？');
    if (/%|提升|准确率|降低/.test(text)) dynamic.push('这些量化结果是如何定义和验证的？如果我怀疑结果有偏差，你如何解释？');
    return [...base, ...(roleSpecific[roleId] || []), ...dynamic].slice(0, 8);
  }

  function pickInterviewQuestion() {
    const roleId = els.interviewRoleSelect.value;
    currentRole = roleId;
    const bank = data.interviewBank?.[roleId] || [];
    if (!bank.length) {
      els.interviewQuestionCard.innerHTML = '<div class="empty-state">当前岗位暂无题库。</div>';
      return;
    }
    currentQuestion = bank[Math.floor(Math.random() * bank.length)];
    els.interviewQuestionCard.innerHTML = `
      <h3>${escapeHtml(currentQuestion.q)}</h3>
      <p>建议作答结构：结论先行 → 原理 / 机制 → 业务例子 → 边界与 trade-off。</p>
      <div class="tag-row">${currentQuestion.keywords.map(k => `<span class="tag">${escapeHtml(k)}</span>`).join('')}</div>
    `;
    els.answerInput.value = '';
    els.feedbackCard.innerHTML = '<div class="empty-state">请开始作答，完成后点击“严格评分”。</div>';
  }

  function speakCurrentQuestion() {
    if (!currentQuestion) return;
    if (!('speechSynthesis' in window)) {
      alert('当前浏览器不支持语音播报。');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(currentQuestion.q);
    utterance.lang = 'zh-CN';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  function startVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('当前浏览器不支持语音识别，请改用打字作答。');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'zh-CN';
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.onresult = (event) => {
      const text = Array.from(event.results).map(result => result[0].transcript).join('');
      els.answerInput.value = text;
    };
    recognition.onerror = () => { alert('语音识别失败，请重试或直接打字。'); };
    recognition.start();
  }

  function flagCurrentQuestion() {
    if (!currentQuestion) return;
    state.flags.push({ question: currentQuestion.q, role: currentRole, time: Date.now() });
    persist('ic_flags', state.flags);
    updateSessionCounters();
    renderSavedFeed();
  }

  function evaluateCurrentAnswer() {
    if (!currentQuestion) {
      alert('请先随机抽一道题。');
      return;
    }
    const answer = els.answerInput.value.trim();
    if (!answer) {
      alert('请先输入你的回答。');
      return;
    }
    const feedback = scoreAnswer(currentQuestion, answer);
    els.feedbackCard.innerHTML = `
      <div class="feedback-score">
        <div class="feedback-badge"><div><strong>${feedback.total}</strong><div>/ 10</div></div></div>
        <div class="feedback-grid">
          ${feedback.blocks.map(block => `
            <div class="feedback-box">
              <h4>${escapeHtml(block.title)}</h4>
              <ul>${block.items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    state.transcripts.unshift({ question: currentQuestion.q, answer, score: feedback.total, time: Date.now(), role: currentRole });
    state.transcripts = state.transcripts.slice(0, 20);
    persist('ic_transcripts', state.transcripts);
    renderTranscriptList();
    updateSessionCounters();
  }

  function scoreAnswer(question, answer) {
    const lower = answer.toLowerCase();
    const keywordHits = question.keywords.filter(k => lower.includes(String(k).toLowerCase())).length;
    const lengthScore = Math.min(3, Math.floor(answer.length / 90));
    const structureScore = ['首先','然后','最后','第一','第二','例如','比如','本质','核心'].filter(k => answer.includes(k)).length >= 2 ? 2 : 1;
    const depthScore = Math.min(3, keywordHits);
    let total = Math.min(10, Math.max(2, lengthScore + structureScore + depthScore + (/[，。；]/.test(answer) ? 1 : 0)));

    const pros = [];
    const cons = [];
    const improve = [];

    if (keywordHits >= 3) pros.push('提到了较多核心关键词，说明不是完全空泛作答。');
    else cons.push('关键词命中偏少，核心机制没有被充分展开。');
    if (answer.length >= 180) pros.push('回答长度基本够用，至少有展开空间。');
    else cons.push('回答偏短，容易让面试官觉得你只会背结论，不会展开。');
    if (/比如|例如|场景|项目/.test(answer)) pros.push('出现了例子或场景，能增强可信度。');
    else improve.push('补一个真实场景或项目例子，让回答更像实战经验而不是背书。');
    if (!/为什么|因为|本质|核心/.test(answer)) improve.push('建议明确说明“为什么”，而不是只报现象和结论。');
    if (!/边界|缺点|问题|trade/.test(answer)) improve.push('建议补充边界条件、代价或 trade-off，这往往是高分回答的分水岭。');
    if (!/首先|第一|先/.test(answer)) improve.push('回答结构还可以更清晰，建议先给结论再分点展开。');
    if (total <= 5) {
      cons.push('当前回答更像碎片记忆，技术链路没有串起来。');
      total = Math.max(3, total);
    }
    return {
      total,
      blocks: [
        { title: '亮点', items: pros.length ? pros : ['目前亮点不够突出，更多是基础描述。'] },
        { title: '问题', items: cons.length ? cons : ['没有明显硬伤，但深度仍可继续提升。'] },
        { title: '改进建议', items: improve.length ? improve : ['下次回答时继续强化结构化表达与案例支撑。'] },
      ],
    };
  }

  function renderTranscriptList() {
    els.transcriptList.innerHTML = state.transcripts.length ? state.transcripts.map(item => `
      <div class="transcript-item">
        <h4>${escapeHtml(item.question)}</h4>
        <small>${escapeHtml(data.roles.find(r => r.id === item.role)?.name || item.role)} · ${formatDate(item.time)} · ${item.score}/10</small>
        <p>${escapeHtml(item.answer.slice(0, 180))}${item.answer.length > 180 ? '…' : ''}</p>
      </div>
    `).join('') : '<div class="empty-state">还没有记录。</div>';
  }

  function renderCodingList() {
    const query = (els.codingSearch.value || '').trim().toLowerCase();
    const difficulty = els.codingDifficultyFilter.value;
    const filtered = data.codingQuestions.filter((item) => {
      const hit = !query || `${item.title} ${item.pattern} ${item.statement}`.toLowerCase().includes(query);
      const diffHit = difficulty === 'all' || item.difficulty === difficulty;
      return hit && diffHit;
    });

    if (!filtered.some(item => currentCodingQuestion && item.id === currentCodingQuestion.id)) {
      currentCodingQuestion = filtered[0] || null;
    }

    els.codingList.innerHTML = filtered.map(item => `
      <button class="coding-item ${currentCodingQuestion && item.id === currentCodingQuestion.id ? 'active' : ''}" type="button" data-code-id="${item.id}">
        <strong>${item.id}. ${escapeHtml(item.title)}</strong>
        <div class="meta">
          <span class="difficulty ${item.difficulty.toLowerCase()}">${item.difficulty}</span>
          <span class="pattern-chip">${escapeHtml(item.pattern)}</span>
        </div>
      </button>
    `).join('');
    renderCodingMain();
  }

  function renderCodingMain() {
    if (!currentCodingQuestion) {
      els.codingMeta.innerHTML = '<div class="empty-state">暂无匹配题目。</div>';
      return;
    }
    els.codingMeta.innerHTML = `
      <div class="section-title-row compact">
        <div>
          <h3>${escapeHtml(currentCodingQuestion.title)}</h3>
          <p>${escapeHtml(currentCodingQuestion.statement)}</p>
        </div>
        <div class="tag-row">
          <span class="difficulty ${currentCodingQuestion.difficulty.toLowerCase()}">${currentCodingQuestion.difficulty}</span>
          <span class="pattern-chip">${escapeHtml(currentCodingQuestion.pattern)}</span>
        </div>
      </div>
    `;
    fillCodeTemplate();
    els.sampleInput.value = defaultSampleInput(currentCodingQuestion.title);
    els.sampleOutput.value = '';
  }

  function fillCodeTemplate() {
    if (!currentCodingQuestion) return;
    if (currentLanguage === 'javascript') {
      els.codeEditor.value = `function solve(input) {\n  // ${currentCodingQuestion.title}\n  // 读取输入后返回字符串结果\n  const lines = input.trim().split(/\\n/).filter(Boolean);\n  return lines.join(' | ');\n}\n`;
    } else {
      els.codeEditor.value = `def solve(input_str):\n    # ${currentCodingQuestion.title}\n    # 读取输入后返回字符串结果\n    lines = [line for line in input_str.strip().split('\\n') if line]\n    return ' | '.join(lines)\n`;
    }
  }

  async function runSampleCode() {
    const code = els.codeEditor.value;
    const input = els.sampleInput.value;
    els.sampleOutput.value = '运行中...';
    try {
      if (currentLanguage === 'javascript') {
        const runner = new Function(`${code}\nreturn solve;`)();
        els.sampleOutput.value = String(runner(String(input)));
      } else {
        const pyodide = await ensurePyodide();
        pyodide.globals.set('USER_INPUT', String(input));
        await pyodide.runPythonAsync(`${code}\nresult = solve(USER_INPUT)`);
        const result = pyodide.globals.get('result');
        els.sampleOutput.value = String(result);
      }
    } catch (error) {
      els.sampleOutput.value = `运行失败：${error.message}`;
    }
  }

  function defaultSampleInput(title) {
    const samples = {
      'Two Sum': '4\n2 7 11 15\n9',
      'Binary Search': '5\n1 3 5 7 9\n7',
      'Valid Parentheses': '()[]{}',
      'Maximum Depth of Binary Tree': '1 2 3 null null 4 5',
    };
    return samples[title] || 'sample\ninput';
  }

  async function ensurePyodide() {
    if (!pyodideReady) {
      pyodideReady = (async () => {
        if (!window.loadPyodide) throw new Error('Pyodide 未加载，请检查网络。');
        return await window.loadPyodide();
      })();
    }
    return pyodideReady;
  }

  function renderMindmap() {
    const columns = buildMindmapColumns(state.mindmap);
    els.mindmapTree.innerHTML = columns.map(column => `
      <div class="mindmap-column">
        <h4>第 ${column.level + 1} 层</h4>
        ${column.nodes.map(node => `
          <button class="mindmap-node ${state.selectedMindmapNodeId === node.id ? 'active' : ''}" type="button" data-mindmap-id="${node.id}">
            <strong>${escapeHtml(node.label)}</strong>
            <span>${escapeHtml(node.note || '暂无说明')}</span>
          </button>
        `).join('')}
      </div>
    `).join('');
    els.mindmapParent.innerHTML = '<option value="">无（根节点）</option>' + state.mindmap.map(node => `<option value="${node.id}">${escapeHtml(node.label)}</option>`).join('');
  }

  function buildMindmapColumns(nodes) {
    const levels = {};
    nodes.forEach((node) => {
      const level = getMindmapLevel(node, nodes);
      levels[level] = levels[level] || [];
      levels[level].push(node);
    });
    return Object.keys(levels).sort((a,b) => Number(a)-Number(b)).map(level => ({ level: Number(level), nodes: levels[level] }));
  }

  function getMindmapLevel(node, nodes) {
    let level = 0;
    let current = node;
    while (current && current.parentId) {
      current = nodes.find(item => item.id === current.parentId);
      if (current) level += 1;
      if (level > 20) break;
    }
    return level;
  }

  function selectMindmapNode(id) {
    const node = state.mindmap.find(item => item.id === id);
    if (!node) return;
    state.selectedMindmapNodeId = node.id;
    els.mindmapLabel.value = node.label;
    els.mindmapParent.value = node.parentId || '';
    els.mindmapNote.value = node.note || '';
    renderMindmap();
  }

  function saveMindmapNode() {
    const label = els.mindmapLabel.value.trim();
    const parentId = els.mindmapParent.value || null;
    const note = els.mindmapNote.value.trim();
    if (!label) {
      alert('请先填写节点名称。');
      return;
    }
    if (state.selectedMindmapNodeId) {
      const target = state.mindmap.find(node => node.id === state.selectedMindmapNodeId);
      if (target) {
        target.label = label;
        target.parentId = parentId;
        target.note = note;
      }
    } else {
      state.mindmap.push({ id: `node-${Date.now()}`, label, parentId, note });
    }
    persist('ic_mindmap', state.mindmap);
    renderMindmap();
    clearMindmapForm();
  }

  function deleteMindmapNode() {
    if (!state.selectedMindmapNodeId) return;
    const deleteIds = new Set([state.selectedMindmapNodeId]);
    let changed = true;
    while (changed) {
      changed = false;
      state.mindmap.forEach((node) => {
        if (node.parentId && deleteIds.has(node.parentId) && !deleteIds.has(node.id)) {
          deleteIds.add(node.id);
          changed = true;
        }
      });
    }
    state.mindmap = state.mindmap.filter(node => !deleteIds.has(node.id));
    state.selectedMindmapNodeId = null;
    persist('ic_mindmap', state.mindmap);
    renderMindmap();
    clearMindmapForm();
  }

  function resetMindmap() {
    state.mindmap = createDefaultMindmap();
    state.selectedMindmapNodeId = null;
    persist('ic_mindmap', state.mindmap);
    renderMindmap();
    clearMindmapForm();
  }

  function clearMindmapForm() {
    state.selectedMindmapNodeId = null;
    els.mindmapLabel.value = '';
    els.mindmapParent.value = '';
    els.mindmapNote.value = '';
    renderMindmap();
  }

  function handleSearchInput() {
    const query = els.globalSearch.value.trim().toLowerCase();
    if (!query) {
      els.searchPopover.classList.add('hidden');
      els.searchPopover.innerHTML = '';
      return;
    }
    const results = [];
    data.roles.forEach(role => {
      const text = `${role.name} ${role.desc}`.toLowerCase();
      if (text.includes(query)) results.push({ type: 'role', target: role.id, title: role.name, subtitle: role.desc });
    });
    Object.entries(data.modules).forEach(([roleId, modules]) => {
      modules.forEach(module => {
        const text = `${module.title} ${module.summary} ${(module.search || []).join(' ')}`.toLowerCase();
        if (text.includes(query)) {
          results.push({ type: 'module', target: module.id, roleId, title: module.title, subtitle: module.summary });
        }
      });
    });
    data.codingQuestions.forEach(item => {
      const text = `${item.title} ${item.pattern}`.toLowerCase();
      if (text.includes(query)) {
        results.push({ type: 'coding', target: String(item.id), title: item.title, subtitle: `${item.pattern} · ${item.difficulty}` });
      }
    });

    const limited = results.slice(0, 8);
    if (!limited.length) {
      els.searchPopover.innerHTML = '<div class="search-result-btn"><strong>没有找到结果</strong><span>试试输入岗位、模块名或算法题名。</span></div>';
      els.searchPopover.classList.remove('hidden');
      return;
    }
    els.searchPopover.innerHTML = limited.map(item => `
      <button class="search-result-btn" type="button" data-search-type="${item.type}" data-search-target="${item.target}" ${item.roleId ? `data-search-role="${item.roleId}"` : ''}>
        <strong>${escapeHtml(item.title)}</strong>
        <span>${escapeHtml(item.subtitle)}</span>
      </button>
    `).join('');
    els.searchPopover.classList.remove('hidden');
  }

  function handleSearchSelection(type, target) {
    const btn = document.querySelector(`[data-search-type="${type}"][data-search-target="${CSS.escape(target)}"]`);
    if (type === 'role') {
      currentRole = target;
      currentModuleId = data.modules[currentRole][0].id;
      openPanel('knowledge');
      renderKnowledgeRoleChips();
      renderModuleList();
      renderKnowledgeMain();
      loadNoteForCurrentModule();
    } else if (type === 'module') {
      const roleId = roleHint || findRoleByModuleId(target);
      currentRole = roleId || currentRole;
      currentModuleId = target;
      openPanel('knowledge');
      renderKnowledgeRoleChips();
      renderModuleList();
      renderKnowledgeMain();
      loadNoteForCurrentModule();
    } else if (type === 'coding') {
      currentCodingQuestion = data.codingQuestions.find(item => String(item.id) === String(target)) || currentCodingQuestion;
      openPanel('coding');
      renderCodingList();
    }
    els.searchPopover.classList.add('hidden');
    els.globalSearch.value = '';
  }

  function findRoleByModuleId(moduleId) {
    return Object.keys(data.modules).find(roleId => data.modules[roleId].some(item => item.id === moduleId));
  }

  function renderRightRailTips(tips) {
    els.railTips.innerHTML = tips.map(item => `<li>${escapeHtml(item)}</li>`).join('');
  }

  function renderSavedFeed() {
    const flagged = state.flags.slice(-4).reverse();
    const noted = Object.entries(state.notes).filter(([, value]) => String(value || '').trim()).slice(-4).reverse();
    const feed = [];
    flagged.forEach((item) => {
      feed.push(`<div class="saved-item"><strong>Flag 题目</strong>${escapeHtml(item.question)}<small>${formatDate(item.time)}</small></div>`);
    });
    noted.forEach(([moduleId, note]) => {
      feed.push(`<div class="saved-item"><strong>${escapeHtml(findModuleById(moduleId)?.title || '模块备忘')}</strong>${escapeHtml(String(note).slice(0, 88))}<small>备忘录摘要</small></div>`);
    });
    els.dashboardSaved.innerHTML = feed.length ? feed.join('') : '<div class="empty-state">还没有收藏或笔记摘要。</div>';
  }

  function updateSessionCounters() {
    els.flagCount.textContent = String(state.flags.length);
    els.noteCount.textContent = String(Object.values(state.notes).filter(value => String(value || '').trim()).length);
    els.transcriptCount.textContent = String(state.transcripts.length);
  }

  function findModuleById(id) {
    return Object.values(data.modules).flat().find(item => item.id === id) || null;
  }

  function createDefaultMindmap() {
    return [
      { id: 'root-1', label: '校招面试', parentId: null, note: '总目标：简历深挖 + 八股 + 手撕代码 + 模拟面试' },
      { id: 'root-2', label: '简历深挖', parentId: 'root-1', note: '背景、动作、结果、权衡' },
      { id: 'root-3', label: '八股知识', parentId: 'root-1', note: '按岗位线拆模块复习' },
      { id: 'root-4', label: '算法模式', parentId: 'root-1', note: '高频 150-200 模式优先' },
      { id: 'node-5', label: '项目复盘', parentId: 'root-2', note: '最难点 / trade-off / 指标' },
      { id: 'node-6', label: 'RAG', parentId: 'root-3', note: 'chunk / retrieval / rerank / eval' },
      { id: 'node-7', label: '数据库', parentId: 'root-3', note: '索引 / MVCC / explain / 锁' },
      { id: 'node-8', label: 'Sliding Window', parentId: 'root-4', note: '维护窗口状态与答案更新' },
    ];
  }

  function loadJSON(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function persist(key, value) {
    window.localStorage.setItem(key, JSON.stringify(value));
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(ts) {
    return new Date(ts).toLocaleString('zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  function debounce(fn, wait) {
    let timer = null;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), wait);
    };
  }
})();
