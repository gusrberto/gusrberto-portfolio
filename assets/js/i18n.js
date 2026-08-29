window.I18N = {
  en: {
    nav_about: "About",
    nav_experience: "Experience",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_contact: "Contact",

    themeToggle_aria: "Toggle color theme",
    langToggle_aria: "Switch language",
    burger_aria: "Open menu",

    hero_eyebrow: "Data Engineer · Brasília, DF",
    hero_title: "I build pipelines that keep <em>messy data</em> honest.",
    hero_lede: "Software Engineering student focused on data engineering. I design ingestion, modeling, and data-quality systems that run in production, not just in notebooks, currently as part of the data team behind GovHub at LabLivre.",
    hero_ctaContact: "Get in touch",
    hero_ctaWork: "See my work",
    hero_ctaResume: "Download résumé",

    about_eyebrow: "01 · About",
    about_title: "Where the data comes from matters",
    about_p1: "I'm a Software Engineering student in Brasília, Brazil, in my final year, focused on data engineering. Most of what I know comes from building things that actually run in production: pipelines that move large volumes of files without losing any of them, checks that catch bad data before it reaches a dashboard, and systems that keep working long after I've moved on to the next problem.",
    about_p2: "I currently work on the data team behind <strong>GovHub</strong>, a LabLivre project that consolidates municipal datasets from Brazil's Ministry of Cities into a single data lake. Before that, I worked on <strong>SciNewsAI</strong>, an academic project that uses retrieval-augmented generation to turn scientific papers into accessible content.",
    about_p3: "I care about pipelines that are boring in the best way: predictable, well documented, and easy for the next engineer to pick up.",

    facts_basedInLabel: "Based in",
    facts_basedInValue: "Brasília, DF (UTC-3)",
    facts_currentlyLabel: "Currently",
    facts_currentlyValue: "Data Engineering Intern @ LabLivre / GovHub",
    facts_studyingLabel: "Studying",
    facts_studyingValue: "Software Engineering, UnB",
    facts_openToLabel: "Open to",
    facts_openToValue: "Remote or hybrid (Brasília) roles",

    experience_eyebrow: "02 · Experience",
    experience_title: "Experience",

    exp1_role: 'Data Engineering Intern <span class="timeline__org">— LabLivre · GovHub Project</span>',
    exp1_meta: "FEB 2026 – PRESENT · BRASÍLIA, DF",
    exp1_desc: "Part of the data team behind GovHub, consolidating municipal datasets from different government agencies into a unified, LGPD-compliant data lake.",
    exp1_b1: "Implemented the dbt pipeline (bronze → silver → gold) for Minha Casa, Minha Vida (FAR) housing developments, modeling construction progress for a national map and state-level dashboards.",
    exp1_b2: "Built ingestion DAGs in Apache Airflow to bring municipal datasets from SFTP into a data lake on MinIO, with file-hash idempotency and parallel multipart upload for files up to 37 GB.",
    exp1_b3: "Built API and web scraping ingestion DAGs for FGV economic indicators, replicating the authentication flow of a legacy OutSystems/ASP.NET system to automate a manual process.",
    exp1_b4: "Implemented deterministic HMAC-SHA256 masking for sensitive data (CPF, ZIP code, address) across 1,600+ files, preserving join integrity across datasets.",
    exp1_b5: "Designed the lake's bronze layer in typed Parquet, replacing ~2,000 untyped VARCHAR tables with a single incremental, idempotent architecture.",

    exp2_role: 'Data &amp; Pipeline Contributor <span class="timeline__org">— SciNewsAI · UnB</span>',
    exp2_meta: "AUG 2025 – DEC 2025 · ACADEMIC PROJECT",
    exp2_desc: "Platform that monitors arXiv papers and uses generative AI/RAG to turn them into accessible content via blog and newsletter.",
    exp2_b1: "Built automated collection pipelines (scraping and APIs) and metadata preprocessing to feed the paper catalog.",
    exp2_b2: "Integrated retrieval and generation components and orchestrated the flow with Docker across scrapers, the AI pipeline, and web services.",

    projects_eyebrow: "03 · Projects",
    projects_title: "Selected work",

    card1_kicker: "Data lake · Production",
    card1_title: "Municipal Data Lake — GovHub",
    card1_desc: "End-to-end ingestion for hundreds of municipal data sources: SFTP pipelines with file-hash idempotency, a masking layer for personal data, and a typed Parquet bronze layer that replaced ~2,000 untyped tables with a single incremental architecture.",
    card1_link1: "Repository ↗",
    card1_link2: "Docs ↗",

    card2_kicker: "Web scraping · Reverse engineering",
    card2_title: "Automating a Legacy Login Flow",
    card2_desc: "FGV publishes economic indicators behind a legacy OutSystems/ASP.NET login with no public API. I reproduced its authentication flow (dynamic hashes, ViewState, DevExpress grid) in Python to automate a collection that used to be done by hand every month.",
    card2_link1: "Read the code ↗",

    card3_kicker: "RAG · Academic project",
    card3_desc: "A platform that monitors arXiv, ranks papers by relevance, and uses retrieval-augmented generation to turn dense academic writing into accessible summaries for a blog and newsletter.",
    card3_link1: "Repository ↗",
    card3_link2: "Docs ↗",

    skills_eyebrow: "04 · Skills",
    skills_title: "Toolbox",
    skillgroup1_title: "Languages &amp; data",
    skillgroup2_title: "Orchestration &amp; modeling",
    skillgroup3_title: "Storage &amp; ingestion",
    skillgroup4_title: "Quality &amp; ops",
    chip_masking: "Data masking (LGPD)",
    chip_idempotent: "Idempotent pipelines",

    education_eyebrow: "05 · Education",
    education_title: "Education",
    edu1_title: "Software Engineering",
    edu1_sub: "UnB – University of Brasília<br>July 2021 – Present",
    edu2_title: "Advanced English",
    edu2_sub: "FISK – Fundação Richard Hugh Fisk<br>January 2014 – December 2018",

    contact_eyebrow: "06 · Contact",
    contact_title: "Let's build something reliable.",
    contact_lede: "Open to remote and hybrid (Brasília) data engineering roles and internships. The fastest way to reach me is email.",
    contact_phoneLede: "or call",
    contact_whatsapp: "message on WhatsApp",

    footer_tagline: "Built with HTML, CSS &amp; JS · hosted on GitHub Pages",

    resume_href: "assets/resume/resume-gustavo-melo.pdf",

    meta_title: "Gustavo Melo — Data Engineer",
    meta_description: "Data Engineer building reliable pipelines and data lake infrastructure. Currently at LabLivre / GovHub."
  },

  pt: {
    nav_about: "Sobre",
    nav_experience: "Experiência",
    nav_projects: "Projetos",
    nav_skills: "Habilidades",
    nav_contact: "Contato",

    themeToggle_aria: "Alternar tema",
    langToggle_aria: "Mudar idioma",
    burger_aria: "Abrir menu",

    hero_eyebrow: "Engenheiro de Dados · Brasília, DF",
    hero_title: "Eu construo pipelines que transformam <em>dados bagunçados</em> em dados confiáveis.",
    hero_lede: "Graduando em Engenharia de Software focado em engenharia de dados. Desenho sistemas de ingestão, modelagem e qualidade de dados que rodam em produção, não só em notebooks, atualmente na equipe de dados por trás do GovHub, na LabLivre.",
    hero_ctaContact: "Entrar em contato",
    hero_ctaWork: "Ver meu trabalho",
    hero_ctaResume: "Baixar currículo",

    about_eyebrow: "01 · Sobre",
    about_title: "De onde os dados vêm importa",
    about_p1: "Sou graduando em Engenharia de Software em Brasília, no último ano, focado em engenharia de dados. A maior parte do que sei vem de construir coisas que realmente rodam em produção: pipelines que movem grandes volumes de arquivos sem perder nenhum, verificações que pegam dados ruins antes que cheguem a um dashboard, e sistemas que continuam funcionando muito depois que eu já passei pro próximo problema.",
    about_p2: "Atualmente trabalho na equipe de dados por trás do <strong>GovHub</strong>, um projeto da LabLivre que consolida bases municipais do Ministério das Cidades em um único data lake. Antes disso, trabalhei no <strong>SciNewsAI</strong>, um projeto acadêmico que usa geração aumentada por recuperação (RAG) para transformar artigos científicos em conteúdo acessível.",
    about_p3: "Gosto de pipelines que são chatos no bom sentido: previsíveis, bem documentados e fáceis para o próximo engenheiro entender.",

    facts_basedInLabel: "Baseado em",
    facts_basedInValue: "Brasília, DF (UTC-3)",
    facts_currentlyLabel: "Atualmente",
    facts_currentlyValue: "Estagiário de Engenharia de Dados @ LabLivre / GovHub",
    facts_studyingLabel: "Estudando",
    facts_studyingValue: "Engenharia de Software, UnB",
    facts_openToLabel: "Aberto a",
    facts_openToValue: "Vagas remotas ou híbridas (Brasília)",

    experience_eyebrow: "02 · Experiência",
    experience_title: "Experiência",

    exp1_role: 'Estagiário de Engenharia de Dados <span class="timeline__org">— LabLivre · Projeto GovHub</span>',
    exp1_meta: "FEV 2026 – O MOMENTO · BRASÍLIA, DF",
    exp1_desc: "Parte da equipe de dados por trás do GovHub, consolidando bases municipais de diferentes órgãos públicos em um data lake unificado e em conformidade com a LGPD.",
    exp1_b1: "Implementei o pipeline dbt (bronze → silver → gold) de empreendimentos do Minha Casa, Minha Vida (FAR), modelando a execução de obras para um mapa nacional e painéis estaduais.",
    exp1_b2: "Construí DAGs de ingestão no Apache Airflow para trazer bases municipais via SFTP a um data lake em MinIO, com idempotência por hash de arquivo e upload multipart paralelo para arquivos de até 37 GB.",
    exp1_b3: "Construí DAGs de ingestão via API e web scraping para indicadores econômicos da FGV, reproduzindo o fluxo de autenticação de um sistema legado OutSystems/ASP.NET para automatizar um processo manual.",
    exp1_b4: "Implementei mascaramento determinístico via HMAC-SHA256 para dados sensíveis (CPF, CEP, endereço) em mais de 1.600 arquivos, preservando a integridade dos joins entre bases.",
    exp1_b5: "Projetei a camada bronze do lake em Parquet tipado, substituindo cerca de 2.000 tabelas VARCHAR não tipadas por uma arquitetura única, incremental e idempotente.",

    exp2_role: 'Colaborador de Dados e Pipeline <span class="timeline__org">— SciNewsAI · UnB</span>',
    exp2_meta: "AGO 2025 – DEZ 2025 · PROJETO ACADÊMICO",
    exp2_desc: "Plataforma que monitora artigos do arXiv e usa IA generativa/RAG para transformá-los em conteúdo acessível via blog e newsletter.",
    exp2_b1: "Construí pipelines de coleta automatizada (scraping e APIs) e pré-processamento de metadados para alimentar o catálogo de papers.",
    exp2_b2: "Integrei os componentes de busca e geração e orquestrei o fluxo com Docker entre scrapers, o pipeline de IA e os serviços web.",

    projects_eyebrow: "03 · Projetos",
    projects_title: "Trabalhos selecionados",

    card1_kicker: "Data lake · Produção",
    card1_title: "Data Lake Municipal — GovHub",
    card1_desc: "Ingestão de ponta a ponta para centenas de fontes de dados municipais: pipelines SFTP com idempotência por hash de arquivo, uma camada de mascaramento para dados pessoais, e uma camada bronze em Parquet tipado que substituiu ~2.000 tabelas não tipadas por uma arquitetura única e incremental.",
    card1_link1: "Repositório ↗",
    card1_link2: "Documentação ↗",

    card2_kicker: "Web scraping · Engenharia reversa",
    card2_title: "Automatizando um Login Legado",
    card2_desc: "A FGV publica indicadores econômicos atrás de um login legado OutSystems/ASP.NET sem API pública. Reproduzi o fluxo de autenticação (hashes dinâmicos, ViewState, grid DevExpress) em Python para automatizar uma coleta que antes era feita manualmente todo mês.",
    card2_link1: "Ver o código ↗",

    card3_kicker: "RAG · Projeto acadêmico",
    card3_desc: "Uma plataforma que monitora o arXiv, ranqueia artigos por relevância e usa geração aumentada por recuperação para transformar textos acadêmicos densos em resumos acessíveis para um blog e newsletter.",
    card3_link1: "Repositório ↗",
    card3_link2: "Documentação ↗",

    skills_eyebrow: "04 · Habilidades",
    skills_title: "Ferramentas",
    skillgroup1_title: "Linguagens &amp; dados",
    skillgroup2_title: "Orquestração &amp; modelagem",
    skillgroup3_title: "Armazenamento &amp; ingestão",
    skillgroup4_title: "Qualidade &amp; operação",
    chip_masking: "Mascaramento de dados (LGPD)",
    chip_idempotent: "Pipelines idempotentes",

    education_eyebrow: "05 · Educação",
    education_title: "Educação",
    edu1_title: "Engenharia de Software",
    edu1_sub: "UnB – Universidade de Brasília<br>Julho de 2021 – o momento",
    edu2_title: "Inglês Avançado",
    edu2_sub: "FISK – Fundação Richard Hugh Fisk<br>Janeiro de 2014 – Dezembro de 2018",

    contact_eyebrow: "06 · Contato",
    contact_title: "Vamos construir algo confiável.",
    contact_lede: "Aberto a vagas remotas ou híbridas (Brasília) em engenharia de dados e estágios. A forma mais rápida de falar comigo é por email.",
    contact_phoneLede: "ou ligue",
    contact_whatsapp: "chame no WhatsApp",

    footer_tagline: "Feito com HTML, CSS e JS · hospedado no GitHub Pages",

    resume_href: "assets/resume/curriculo-gustavo-melo.pdf",

    meta_title: "Gustavo Melo — Engenheiro de Dados",
    meta_description: "Engenheiro de Dados construindo pipelines confiáveis e infraestrutura de data lake. Atualmente na LabLivre / GovHub."
  }
};

window.applyLanguage = function (lang) {
  var dict = window.I18N[lang] || window.I18N.en;

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    var key = el.getAttribute("data-i18n-aria");
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });

  document.querySelectorAll("[data-i18n-href]").forEach(function (el) {
    var key = el.getAttribute("data-i18n-href");
    if (dict[key] !== undefined) el.setAttribute("href", dict[key]);
  });

  if (dict.meta_title) document.title = dict.meta_title;
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && dict.meta_description) metaDesc.setAttribute("content", dict.meta_description);

  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

  var langBtn = document.querySelector(".lang-toggle");
  if (langBtn) langBtn.textContent = lang === "pt" ? "EN" : "PT";
};
