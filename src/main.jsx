import { collection } from './collection.js';
import { CaseExperience } from './CaseExperience.jsx';
import { BonePanel } from './BonePanel.jsx';
import {CmfStudy, airDotsCover, study} from './AirDotsStudy.jsx';
import { WatchPanel, watchSlides } from './WatchPanel.jsx';
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { useInView, useMotionValue, useSpring } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Bot,
  ChevronLeft,
  ChevronRight,
  Languages,
  Mail,
  Search,
  Send,
} from 'lucide-react';
import { requestAgentDecision, resolveAgentFallbackDecision } from './lib/agentClient.js';
import { warmSupabaseConnection } from './lib/supabaseClient.js';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './styles.css';
import './wasteflow/wasteflow.css';
import './mobile-spec.css';
import './mobile.css';
import { CabinetStory } from './CabinetStory.jsx';
import './cabinet-story.css';
import './collection.css';
import { WasteFlowCaseStudy } from './wasteflow/WasteFlowBoard.jsx';

gsap.registerPlugin(ScrollTrigger);

const CONTACT_EMAIL = 'lin297861138@gmail.com';
const FLOATING_BUTTON_SIZE = 80;
const FLOATING_OFFSET = 20;
const FLOATING_STACK_GAP = 12;
const AGENT_DEFAULT_POSITION = {
  x: FLOATING_OFFSET,
  y: FLOATING_OFFSET + FLOATING_BUTTON_SIZE + FLOATING_STACK_GAP,
};

const copy = {
  en: {
    brand: 'Portfolio',
    work: 'Work',
    about: 'About',
    back: 'Back',
    heroTitle: 'Intelligence Takes Shape',
    heroSub: 'Industrial design, AI interaction, and digital systems in one portfolio.',
    workTitle: 'Work, organized by direction',
    workSub:
      'Each direction is a horizontal rail. Drag sideways, open a work, and read its process as a full case page.',
    aboutTitle: 'A portfolio system for hybrid product work.',
    aboutCopy:
      'The work connects industrial design, CMF, hardware delivery, AI interaction, web prototypes, and data systems into one evidence structure.',
    aboutIntroKicker: 'Portfolio / Systems / Objects',
    aboutIntroLine: [
      'I design interfaces and interactions for AI tools and digital products.',
      'I also design the forms, materials and finishes of industrial equipment and consumer electronics.',
    ],
    aboutIntroSignals: ['Research', 'Prototype', 'Interface', 'Object'],
    process: 'Process',
    role: 'Role',
    year: 'Year',
    evidence: 'Evidence',
    source: 'Project details',
    blocked: 'GitHub source pending',
    agentTitle: 'Portfolio Agent',
    agentCopy:
      'Ask by theme. This prototype routes visitors to matching projects and keeps the entry available across the site.',
    agentInput: 'Search AI, CMF, hardware, data...',
    hideAgent: 'Hide entry',
    achievementLabel: 'Selected signals',
    productShowcaseLabel: 'Product Form',
    productShowcaseTitle: 'Product Form',
    productShowcaseCopy: 'Hardware, CMF, and equipment projects are shown as objects first, then opened as process pages.',
    digitalCaseLabel: 'Digital Systems',
    digitalCaseTitle: 'Interface projects read as scrollable case moments.',
    digitalCaseCopy: 'Web, AI, and data systems use a large image plus short decision notes instead of dense explanation.',
    allWorksLabel: 'Full Index',
    footerNote: 'AI / Industrial Design / Web / CMF',
    suggestions: [
      ['AI product evidence', 'miro'],
      ['Industrial design process', 'cross-ripple'],
      ['CMF and production', 'xiaomi-cmf'],
      ['Knowledge graph systems', 'tcm-kg'],
    ],
  },
  zh: {
    brand: '作品集',
    work: '作品',
    about: '关于',
    back: '返回',
    heroTitle: '智能成形',
    heroSub: '工业设计、AI 交互与数字系统的复合作品集。',
    workTitle: '按方向组织作品',
    workSub: '每一类都是横向作品带。左右拖动，进入项目后按完整过程阅读。',
    aboutTitle: '一个面向复合型产品能力的作品系统。',
    aboutCopy:
      '这里把工业设计、CMF、硬件推进、AI 交互、Web 原型和数据系统组织成一套连续的证据结构。',
    aboutIntroKicker: '作品集 / 系统 / 物体',
    aboutIntroLine: [
      '我为 AI 工具和数字产品设计界面与交互。',
      '我也做工业设备和消费电子的造型、材料与表面工艺设计。',
    ],
    aboutIntroSignals: ['研究', '原型', '界面', '物体'],
    process: '过程',
    role: '角色',
    year: '年份',
    evidence: '证据',
    source: '项目信息',
    blocked: 'GitHub 来源待补',
    agentTitle: '作品 Agent',
    agentCopy: '按主题提问。当前原型会把访客导向匹配的作品，并在全站保留入口。',
    agentInput: '搜索 AI、CMF、硬件、数据...',
    hideAgent: '隐藏入口',
    achievementLabel: '关键信号',
    productShowcaseLabel: '产品形态',
    productShowcaseTitle: '产品形态',
    productShowcaseCopy: '硬件、CMF 与设备项目先以物体被看见，再进入完整过程页。',
    digitalCaseLabel: '数字系统',
    digitalCaseTitle: '界面项目用滚动案例阅读。',
    digitalCaseCopy: 'Web、AI 与数据系统用大图和短判断呈现，不堆长段说明。',
    allWorksLabel: '完整索引',
    footerNote: 'AI / 工业设计 / Web / CMF',
    suggestions: [
      ['AI 产品证据', 'miro'],
      ['工业设计过程', 'cross-ripple'],
      ['CMF 与量产', 'xiaomi-cmf'],
      ['知识图谱系统', 'tcm-kg'],
    ],
  },
};

const moduleIntros = {
  projectArchive: {
    zh: [
      '这里是更完整的项目索引。',
      '有些来自商业落地，有些来自概念实验，',
      '共同记录了我对系统、产品和体验的持续训练。',
    ],
    en: [
      'This is the broader project index.',
      'Some are commercial deliveries; others are concept experiments.',
      'Together, they show my continuous training in systems, products, and experience.',
    ],
  },
};

const categories = [
  {
    id: 'digital',
    title: { en: 'Digital / Web / AI', zh: '数字 / Web / AI' },
    summary: {
      en: 'Interactive products, AI-assisted prototypes, cultural interfaces, and mobile experiences.',
      zh: '互动产品、AI 原型、文化界面和移动体验。',
    },
  },
  {
    id: 'concept',
    title: { en: 'Concept / Hardware', zh: '概念 / 硬件' },
    summary: {
      en: 'Physical-product concepts, wearable systems, assistive objects, and hardware-adjacent services.',
      zh: '实体产品概念、穿戴系统、辅助物件和硬件相关服务。',
    },
  },
  {
    id: 'production',
    title: { en: 'Production / CMF', zh: '量产 / CMF' },
    summary: {
      en: 'CMF, manufacturable details, launched products, cost-down logic, and supplier-facing design work.',
      zh: 'CMF、可量产细节、上市产品、降本逻辑和供应链协作设计。',
    },
  },
  {
    id: 'research',
    title: { en: 'Research / Systems', zh: '研究 / 系统' },
    summary: {
      en: 'Knowledge graphs, NLP pipelines, product governance, and research-to-interface translation.',
      zh: '知识图谱、NLP 流程、产品治理，以及从研究到界面的转译。',
    },
  },
];

const steps = {
  en: [
    'Background / problem',
    'Thinking / framing',
    'Structure / prototype',
    'Interface / model / system',
    'Render / effect',
    'Result / value',
  ],
  zh: ['背景 / 问题', '思路 / 定义', '结构 / 原型', '界面 / 建模 / 系统', '渲染 / 效果', '结果 / 价值'],
};

const momentaSoftwareImage = (index) =>
  `/portfolio/momenta-software/momenta-software-${String(index).padStart(2, '0')}.webp`;

const momentaSoftwareScrollSequence = (slug, count) =>
  Array.from({ length: count }, (_, index) =>
    `/portfolio/momenta-software/scroll/${slug}/frame-${String(index + 1).padStart(3, '0')}.webp`
  );

const momentaSoftwareVideoPhotoFlowFrames = Array.from({ length: 126 }, (_, index) =>
  `/portfolio/momenta-software/scroll/photo-flow-video/photo-flow-${String(index + 1).padStart(3, '0')}.webp`
);

const momentaSoftwareSequenceNotes = {
  opening: {
    en: 'The first interface motion moves from a quiet grey system map into the full-color product state, making the AI loop feel discovered rather than explained.',
    zh: '第一段界面动画从克制的灰度系统图过渡到完整的彩色产品状态，让 AI 闭环像被用户自然发现，而不是先被解释。',
  },
  photoFlow: {
    en: 'The capture flow is one continuous interaction: camera, context reading, loading, and result review stay in the same story instead of becoming separate screenshots.',
    zh: '拍照流程是一段连续交互：摄影、情境读取、生成加载和结果回看都在同一条故事里，而不是分裂成一张张截图。',
  },
  'photo-1': {
    en: 'The capture flow treats place, touch, and timing as signals. The user records a scene; the system turns it into a music task.',
    zh: '拍照流程把地点、触感和时间变成信号。用户记录一个场景，系统再把它转成音乐任务。',
  },
  'photo-6': {
    en: 'The interface stays quiet while the AI loop becomes visible: input, context reading, generation status, and a result the user can review.',
    zh: '界面保持克制，但 AI 闭环被看见：输入、情境读取、生成状态，以及可回看结果。',
  },
  exploded: {
    en: 'The exploded view explains the companion object as part of the experience, not just a visual accessory.',
    zh: '爆炸图说明这个随身物件属于体验的一部分，而不是单纯的视觉配件。',
    tone: 'dark',
  },
};

const momentaSoftwareStaticNotes = {
  8: {
    en: 'Implementation evidence connects the product idea back to native iOS structure, prototype states, and testable AI behavior.',
    zh: '实现证据把产品想法落回 iOS 原生结构、原型状态，以及可以被测试的 AI 行为。',
  },
  23: {
    en: 'The interface principle comes before the final render: remove noise, keep the model output legible, and let the generated memory feel ready to be reviewed.',
    zh: '在最终效果图之前，先说明界面原则：去掉噪声，让模型输出更容易被判断，也让生成的记忆可以被回看。',
  },
  5: {
    en: 'The final screen closes the story with a generated track: Momenta is framed as a replayable memory, not a one-off AI output.',
    zh: '最后一屏回到生成结果：Momenta 被定义为可回放的记忆，而不是一次性的 AI 输出。',
  },
};

const momentaSoftwareStaticOrder = [4, 6, 7, 8, 9, 10];

const momentaSoftwareGallery = [
  {
    src: momentaSoftwareImage(1),
    className: 'detail-media-momenta-source-frame',
    note: {
      en: 'Momenta begins with a product question: how can AI music respond to a real moment instead of waiting for a blank prompt?',
      zh: 'Momenta 从一个产品问题开始：AI 音乐如何回应真实情境，而不是等待一段空白提示词？',
    },
  },
  {
    src: momentaSoftwareImage(3),
    type: 'frameSequence',
    frames: [momentaSoftwareImage(3), momentaSoftwareImage(2)],
    effect: 'radialWave',
    label: { en: 'Interface reveal interaction', zh: '界面展开交互' },
    note: momentaSoftwareSequenceNotes.opening,
    className: 'detail-media-momenta-source-frame detail-media-frame-sequence-frame detail-media-short-frame-sequence',
  },
  {
    src: momentaSoftwareVideoPhotoFlowFrames[0],
    type: 'frameSequence',
    frames: momentaSoftwareVideoPhotoFlowFrames,
    effect: 'frameSnap',
    label: { en: 'Photo capture interaction', zh: '拍照生成交互' },
    note: momentaSoftwareSequenceNotes.photoFlow,
    className: 'detail-media-momenta-source-frame detail-media-frame-sequence-frame detail-media-momenta-scroll-sequence detail-media-momenta-photo-flow-sequence',
  },
  ...momentaSoftwareStaticOrder.map((index) => ({
    src: momentaSoftwareImage(index),
    note: momentaSoftwareStaticNotes[index] || null,
    className: 'detail-media-momenta-source-frame',
  })),
  {
    src: momentaSoftwareScrollSequence('exploded', 18)[0],
    type: 'frameSequence',
    frames: momentaSoftwareScrollSequence('exploded', 18),
    effect: 'frameSnap',
    label: { en: 'Exploded view interaction', zh: '爆炸图交互' },
    note: momentaSoftwareSequenceNotes.exploded,
    className: 'detail-media-momenta-source-frame detail-media-frame-sequence-frame detail-media-momenta-scroll-sequence detail-media-momenta-dark-sequence',
  },
  {
    src: momentaSoftwareImage(22),
    className: 'detail-media-momenta-source-frame',
  },
  {
    src: momentaSoftwareImage(23),
    note: momentaSoftwareStaticNotes[23],
    className: 'detail-media-momenta-source-frame',
  },
  {
    src: momentaSoftwareImage(5),
    className: 'detail-media-momenta-source-frame',
  },
];

const projects = [
  {
    id: 'miro',
    category: 'digital',
    title: { en: 'Miro AI Rehearsal System', zh: 'Miro AI 演练系统' },
    type: { en: 'AI Product / Web / Backend', zh: 'AI 产品 / Web / 后端' },
    year: '2026',
    image: '/portfolio/miro-software-detail-cover.png',
    wallImage: '/portfolio/daima-work-cover-01.png',
    wallGroup: 'miro',
    gallery: [
      '/portfolio/miro-software-detail-cover.png',
      '/portfolio/miro-software-detail-01.png',
      '/portfolio/miro-software-detail-02.png',
      '/portfolio/miro-software-detail-03.png',
      '/portfolio/miro-software-detail-04.png',
      '/portfolio/miro-software-detail-05.png',
      '/portfolio/miro-software-detail-06.png',
      '/portfolio/miro-software-detail-07.png',
      '/portfolio/miro-software-detail-08.png',
    ],
    detailMediaLabel: { en: 'Software system', zh: '软件系统' },
    mediaNarrative: [
      null,
      null,
      {
        en: 'Miro is positioned for outbound business teams, not casual translation.\nThe focus is high-stakes conversations where timing, tone, and trust matter.',
        zh: 'Miro 面向出海商务团队，而不是随手翻译。\n重点是高风险对话：时机、语气与信任都会影响结果。',
        tone: 'dark',
      },
      null,
      {
        en: 'The mirror becomes useful when memory travels beyond rehearsal.\nSoftware builds the user’s capability, while hardware brings real meeting evidence back.',
        zh: '当记忆不只停留在演练里，镜子才真正有用。\n软件训练用户能力，硬件则把真实会议证据带回系统。',
        tone: 'dark',
      },
      {
        en: 'Behind the loop is a context-grounded AI workflow.\nDocuments, scenarios, cultural cues, and prior reviews shape each coaching round.',
        zh: '这一闭环背后是基于上下文的 AI 工作流。\n文档、场景、文化线索与历史复盘共同塑造每一轮辅导。',
        tone: 'dark',
      },
    ],
    launchNote: {
      en: 'Miro turns cross-cultural business rehearsal into a structured AI coaching flow, where users can practice difficult conversations, review repeated risks, and enter the system through a clear digital product story.',
      zh: 'Miro 将跨文化沟通训练拆成可复盘的 AI 演练流程，让用户先练习高压对话，再回看风险信号与改进路径。',
    },
    role: {
      en: 'Product definition, UX structure, frontend prototype, AI workflow, deployment validation',
      zh: '产品定义、UX 结构、前端原型、AI 流程、部署验证',
    },
    summary: {
      en: 'A cross-cultural communication rehearsal product that moves beyond translation into pragmatics, pacing, taboo phrasing, and longitudinal improvement.',
      zh: '一个跨文化沟通演练产品，不只处理翻译，还处理语用、节奏、禁忌表达和长期提升。',
    },
    evidence: {
      en: ['Static frontend plus FastAPI backend', 'Supabase auth and database', 'Vercel and ECS deployment path', 'PRD, schema, governance and handoff docs'],
      zh: ['静态前端与 FastAPI 后端', 'Supabase 认证与数据库', 'Vercel 与 ECS 部署路径', 'PRD、Schema、治理与交付文档'],
    },
  },
  {
    id: 'palifood',
    category: 'digital',
    title: { en: 'Pai Li Shi', zh: '拍立食' },
    type: { en: 'Food AI / Mobile H5', zh: '食物识别 / 移动 H5' },
    year: '2026',
    image: '/portfolio/palifood-home.png',
    wallImage: '/portfolio/daima-work-cover-02.png',
    wallGroup: 'palifood',
    gallery: [
      '/portfolio/palifood-handheld-fresh.png',
    ],
    launchNote: {
      en: 'Pai Li Shi is framed as a mobile food-recognition and health feedback experience, using lightweight interaction and visual clarity to connect daily meals with personal wellness decisions.',
      zh: '拍立食围绕食物识别与健康反馈展开，用轻量交互把日常饮食记录、识别效率和健康理解串联起来。',
    },
    role: {
      en: 'Scenario definition, mobile UI system, formal prototype validation',
      zh: '场景定义、移动端 UI 系统、正式原型验证',
    },
    summary: {
      en: 'A mobile food-recognition experience around photo capture, health feedback, recommendations, and lightweight social expression.',
      zh: '围绕拍照识别、健康反馈、推荐和轻社交表达构建的移动端食物体验。',
    },
    targetUser: {
      en: 'Mobile users who want quick food recognition, diet feedback, and simple health-oriented decisions after taking a photo.',
      zh: '面向想用手机快速识别食物、获得饮食反馈和健康建议的日常用户。',
    },
    painPoint: {
      en: 'Manual diet logging is slow and fragmented, while photo-based feedback often stops at recognition instead of guiding the next action.',
      zh: '传统饮食记录输入成本高、反馈慢，很多拍照识别只停在识别结果，缺少下一步健康建议。',
    },
    solution: {
      en: 'It connects capture, AI recognition, health feedback, recommendations, and lightweight sharing into one mobile H5 flow.',
      zh: '通过移动 H5 把拍摄、AI 识别、健康反馈、推荐和轻社交串成一个可连续使用的流程。',
    },
    evidence: {
      en: ['Formal H5 prototype', 'Camera and health feedback flow', 'Mobile visual system', 'Validation screenshots'],
      zh: ['正式 H5 原型', '拍照与健康反馈流程', '移动端视觉系统', '验证截图'],
    },
  },

  {
    id: 'tcm-kg',
    category: 'digital',
    title: { en: 'TCM Knowledge Graph', zh: '中医药知识图谱' },
    type: { en: 'Knowledge Graph / Cultural Data', zh: '知识图谱 / 文化数据' },
    year: '2025',
    image: '/portfolio/tcm-full-process-board.png',
    wallGroup: 'tcm',
    gallery: ['/portfolio/tcm-full-process-board.png', '/portfolio/tcm-graph-clean.jpg'],
    role: {
      en: 'Domain modeling, graph structure, ECharts prototype, educational framing',
      zh: '领域建模、图谱结构、ECharts 原型、教育化表达',
    },
    summary: {
      en: 'A knowledge-visualization project connecting classical texts, organs, symptoms, formulas, and herbs as an exploratory cultural-data system.',
      zh: '把古籍、脏腑、症状、方剂与药材连接成可探索的文化数据系统。',
    },
    evidence: {
      en: ['Five-layer network', 'Classical text sources', 'Herb co-occurrence analysis', 'Educational visualization only'],
      zh: ['五层网络', '古籍文本来源', '药材共现分析', '仅作为教育可视化'],
    },
  },
  {
    id: 'offer-quest',
    category: 'digital',
    title: { en: 'Offer Quest', zh: 'Offer Quest' },
    type: { en: 'Learning Product / Web App', zh: '学习产品 / Web 应用' },
    year: '2026',
    image: '/portfolio/offer-quest-china.jpg',
    wallImage: '/portfolio/offer-quest-keyboard-wall-card.png',
    wallImageFit: 'cover',
    gallery: ['/portfolio/offer-quest-desktop.png', '/portfolio/offer-quest-map.png'],
    launchNote: {
      en: 'Offer Quest turns job-search preparation into a game-like learning system, combining quests, progress feedback, and structured review to make career practice more continuous.',
      zh: 'Offer Quest 将求职准备转化为游戏化学习系统，用任务、进度反馈与复盘机制提升持续练习的动力。',
    },
    role: {
      en: 'Product framing, dashboard system, learning-map interaction',
      zh: '产品框定、仪表盘系统、学习地图交互',
    },
    summary: {
      en: 'A job-preparation learning product that turns interview study into structured maps, review cycles, and role-specific progress.',
      zh: '把求职准备转成学习地图、复习节奏和岗位进度管理的 Web 学习产品。',
    },
    evidence: {
      en: ['Dashboard UI', 'Learning map', 'Progress visualization', 'Local prototype screenshots'],
      zh: ['Dashboard 界面', '学习地图', '进度可视化', '本地原型截图'],
    },
  },
  {
    id: 'sport',
    category: 'digital',
    title: { en: 'WasteFlow Reuse Agent', zh: 'WasteFlow 设计复用智能体' },
    type: { en: 'AI Agent / Design Reuse / Industrial Workflow', zh: 'AI 智能体 / 设计复用 / 工业设计流程' },
    year: '2025-2026',
    image: '/portfolio/wasteflow/cover-35auto.png',
    wallImage: '/portfolio/wasteflow/cover-35auto.png',
    wallGroup: 'sport',
    role: {
      en: 'Workflow research, agent system design, board visual system, HTML reconstruction',
      zh: '工作流研究、智能体系统设计、板面视觉系统、HTML 重建',
    },
    summary: {
      en: 'An AI agent for industrial design reuse: it understands new briefs, retrieves and validates historical design assets, and helps designers quickly reuse single-case or multi-case solutions.',
      zh: '面向工业设计方案复用的 AI 智能体：理解新需求，检索并验证历史设计资产，帮助设计师快速复用单案例或多案例方案。',
    },
    targetUser: {
      en: 'Industrial designers who need to locate, validate, and reuse past design assets when responding to similar new briefs.',
      zh: '在面对相似新需求时，需要快速定位、验证并复用历史设计资产的工业设计师。',
    },
    painPoint: {
      en: 'Years of client projects exist as scattered Rhino/KeyShot files and folders, so reusable solutions are hard to find, hard to trust, and hard to combine.',
      zh: '多年客户项目以分散的 Rhino/KeyShot 文件和文件夹存在，可复用方案难找、难验证、难组合。',
    },
    solution: {
      en: 'WasteFlow parses requirement documents, retrieves historical assets through metadata and vector search, validates constraints, and outputs reviewable reuse plans with Rhino/KeyShot integration.',
      zh: 'WasteFlow 解析需求文档，通过元数据与语义检索历史资产，校验约束，并输出可人工审核、可对接 Rhino/KeyShot 的复用方案。',
    },
    evidence: {
      en: ['Agent system architecture', 'Searchable design asset pipeline', 'Single/multi-case reuse strategy', 'Agent workbench concept UI'],
      zh: ['智能体系统架构', '可检索设计资产管线', '单/多案例复用策略', 'Agent 工作台概念界面'],
    },
    source: {
      en: 'Built on real industrial design archives: client folders, Rhino models, and KeyShot renders',
      zh: '基于真实工业设计档案构建：客户文件夹、Rhino 模型与 KeyShot 渲染',
    },
  },
  {
    id: 'momenta',
    category: 'digital',
    title: { en: 'Momenta AI Music Interaction', zh: 'Momenta AI \u97f3\u4e50\u4ea4\u4e92' },
    type: { en: 'SwiftUI iOS / AI Music / Context-Aware App', zh: 'SwiftUI iOS / AI \u97f3\u4e50 / \u60c5\u5883\u611f\u77e5 App' },
    year: '2025',
    image: '/portfolio/momenta-green-cover.png',
    detailVideo: '/portfolio/momenta-software-intro-h264.mp4',
    detailMediaLabel: { en: 'App prototype', zh: 'App \u539f\u578b' },
    gallery: momentaSoftwareGallery,
    role: {
      en: 'AI product framing, SwiftUI iOS prototype, context-signal design, privacy-aware music flow',
      zh: 'AI \u4ea7\u54c1\u5b9a\u4e49\u3001SwiftUI iOS \u539f\u578b\u3001\u60c5\u5883\u4fe1\u53f7\u8bbe\u8ba1\u3001\u9690\u79c1\u53cb\u597d\u7684\u97f3\u4e50\u6d41\u7a0b',
    },
    summary: {
      en: 'A context-aware AI music app that turns a user\u2019s situation, emotion, and memory into generated music that can be played, revisited, and shared.',
      zh: '\u4e00\u4e2a\u60c5\u5883\u611f\u77e5 AI \u97f3\u4e50 App\uff0c\u628a\u7528\u6237\u7684\u60c5\u5883\u3001\u60c5\u7eea\u4e0e\u8bb0\u5fc6\u8f6c\u6210\u53ef\u64ad\u653e\u3001\u53ef\u56de\u8bbf\u3001\u53ef\u5206\u4eab\u7684\u751f\u6210\u97f3\u4e50\u3002',
    },
    evidence: {
      en: ['Confirmed introduction video', 'SwiftUI iOS project structure', 'Context and music interaction screens', 'Process slides and prototype evidence'],
      zh: ['\u5df2\u786e\u8ba4\u4ecb\u7ecd\u89c6\u9891', 'SwiftUI iOS \u9879\u76ee\u7ed3\u6784', '\u60c5\u5883\u4e0e\u97f3\u4e50\u4ea4\u4e92\u754c\u9762', '\u6d41\u7a0b\u5e7b\u706f\u7247\u4e0e\u539f\u578b\u8bc1\u636e'],
    },
    source: { en: 'GitHub · JosicZhou/MOMENTA', zh: 'GitHub · JosicZhou/MOMENTA' },
    mediaNarrative: [
      {
        en: 'The opening frame sets Momenta inside an Apple-native product language before the case moves into the detailed AI music flow.',
        zh: '开场先把 Momenta 放进 Apple 原生产品语境里，再进入后面的 AI 音乐流程讲解。',
      },
      {
        en: 'The first interaction moves from wireframe logic into the finished app system, setting up Momenta as a product flow rather than a single AI feature.',
        zh: '第一个交互从线框逻辑展开到完整 App 系统，把 Momenta 定义成一个产品流程，而不是单个 AI 功能点。',
      },
      {
        en: 'The core input is designed as situation plus emotion plus memory. The user describes the moment; AI carries the composition work.',
        zh: '核心输入被定义为情境、情绪与记忆。用户描述当下，AI 负责把它转译成音乐结构。',
      },
      {
        en: 'The case keeps implementation evidence visible, linking product judgment back to SwiftUI structure, prototype testing, and native interaction limits.',
        zh: '页面保留实现证据，把产品判断落回 SwiftUI 结构、原型测试与原生交互限制。',
      },
      {
        en: 'Health and privacy are treated as product boundaries, not decoration: the system needs enough context without exposing more than the user intends.',
        zh: '健康与隐私不是装饰信息，而是产品边界：系统需要足够语境，但不能越过用户愿意暴露的范围。',
      },
      {
        en: 'Sharing is framed as a moment after generation, where the output becomes something that can be replayed, remembered, or passed on.',
        zh: '分享被放在生成之后：结果不只是播完一首歌，而是可以回放、记住、再传递的瞬间。',
      },
      {
        en: 'The system logic focuses on trust: what context is useful, what data should stay private, and when an AI result is ready to surface.',
        zh: '系统逻辑聚焦在信任：哪些情境有用，哪些数据应保持私密，以及 AI 结果何时适合呈现。',
      },
      {
        en: 'The implementation page turns the concept into evaluation evidence: code, preview, and simulator states make the AI behavior easier to test.',
        zh: '实现页把概念转成评估证据：代码、预览和模拟器状态，让 AI 行为更容易被测试。',
      },
      {
        en: 'The scroll sequence shows the AI loop as a state change: sense the scene, process it, then reveal completion only when the output is ready.',
        zh: '滚动序列把 AI 闭环变成状态变化：感知场景、处理信息，并在结果就绪时再完成呈现。',
      },
      {
        en: 'The signal layer separates useful personal context from uncontrolled data collection, so the product can use health and environment without overreaching.',
        zh: '信号层把有用的个人语境和失控的数据收集区分开，让产品可以使用健康与环境信息，但不越界。',
      },
      {
        en: 'The final principle is restraint: personal signals guide the music system, while the interface stays calm enough for the AI behavior to be understood.',
        zh: '最后的原则是克制：让个人信号引导音乐系统，同时让界面足够安静，便于理解 AI 行为。',
      },
    ],
  },

  {
    id: 'momenta-touch',
    category: 'concept',
    title: { en: 'Momenta Touch', zh: 'Momenta Touch' },
    type: { en: 'Industrial Design / Hardware Concept', zh: '工业设计 / 硬件概念' },
    year: '2025',
    image: '/portfolio/momenta-orbit-square.png',
    hiddenFromArchive: true,
    mediaOnlyDetail: true,
    detailVideo: '/portfolio/momenta-touch-video-v2.mp4',
    gallery: [
      '/portfolio/momenta-detail-01.png',
      '/portfolio/momenta-detail-02.png',
      '/portfolio/momenta-detail-03.png',
      '/portfolio/momenta-touch-refined-04.png',
      '/portfolio/momenta-touch-refined-05.png',
      '/portfolio/momenta-touch-refined-06.png',
      '/portfolio/momenta-touch-refined-07.png',
      '/portfolio/momenta-touch-refined-08.png',
    ],
    mediaAnnotations: {
      '/portfolio/momenta-touch-refined-08.png': [
        { point: [15, 46], bends: [[12, 14]], label: [7, 14], side: 'left', title: { en: 'Display', zh: '显示屏' } },
        { point: [36, 53], bends: [[32, 14]], label: [27, 14], side: 'left', title: { en: 'Circuit board', zh: '电路板' } },
        { point: [42, 53], bends: [[47, 14]], label: [52, 14], side: 'right', title: { en: 'Housing', zh: '机身外壳' } },
        { point: [58, 57], bends: [[63, 18]], label: [68, 18], side: 'right', title: { en: 'Inner disc', zh: '内部圆片' } },
        { point: [75, 70], bends: [[80, 26]], label: [85, 26], side: 'right', title: { en: 'Lens elements', zh: '镜片组' } },
        { point: [86, 68], bends: [[95, 39]], label: [90, 39], side: 'left', title: { en: 'Outer cover', zh: '外盖' } },
        { point: [17.6, 48], bends: [[13, 84]], label: [8, 84], side: 'left', title: { en: 'Side switch', zh: '侧面开关' } },
        { point: [30.4, 77], bends: [[34, 90]], label: [39, 90], side: 'right', title: { en: 'Fasteners', zh: '紧固件' } },
        { point: [62, 67], bends: [[58, 91]], label: [53, 91], side: 'left', title: { en: 'Lens ring', zh: '镜头环' } },
      ],
    },
    role: {
      en: 'Product appearance, device CMF direction, hardware scenario rendering',
      zh: '产品外观、设备 CMF 方向、硬件场景渲染',
    },
    summary: {
      en: 'A hardware concept for Momenta Touch, focused on product presence, material language, and the sensory relationship between object and user.',
      zh: 'Momenta Touch 的硬件概念方向，关注产品存在感、材料语言，以及物体与使用者之间的感知关系。',
    },
    evidence: {
      en: ['Square orbit cover', 'Product video', 'Eight ordered hardware visuals'],
      zh: ['圆盘正方形封面', '产品视频', '八张已排序硬件视觉图'],
    },
  },
  {
    id: 'miro-hardware',
    category: 'concept',
    title: { en: 'Miro Hardware Device', zh: 'Miro 硬件设备' },
    type: { en: 'Industrial Design / Hardware Device', zh: '工业设计 / 硬件设备' },
    year: '2026',
    image: '/portfolio/miro-hardware-orbit-square.png',
    hiddenFromArchive: true,
    mediaOnlyDetail: true,
    detailVideo: '/portfolio/miro-hardware-detail-video.mp4',
    gallery: [
      '/portfolio/miro-hardware-detail-01.png',
      '/portfolio/miro-hardware-detail-02.png',
      '/portfolio/miro-hardware-detail-03.png',
      '/portfolio/miro-hardware-detail-04.png',
    ],
    role: {
      en: 'Product appearance, hardware CMF direction, wearable scenario rendering',
      zh: '产品外观、硬件 CMF 方向、佩戴场景渲染',
    },
    summary: {
      en: 'A physical Miro device concept focused on wearable presence, material finish, and the transition from digital system to tangible object.',
      zh: 'Miro 的实体硬件概念，关注佩戴存在感、材料表面，以及数字系统转化为真实物体后的产品语言。',
    },
    evidence: {
      en: ['Square orbit cover', 'Compressed product video', 'Four ordered hardware visuals'],
      zh: ['圆盘正方形封面', '压缩产品视频', '四张已排序硬件视觉图'],
    },
  },
  {
    id: 'cross-ripple',
    category: 'concept',
    title: { en: 'Cross-ripple Hydrotherapy Wearable', zh: '智能水疗穿戴辅具' },
    type: { en: 'Industrial Design / Wearable Concept', zh: '工业设计 / 穿戴概念' },
    year: '2019-2021',
    image: '/portfolio/watsu-orbit-square.png',
    wallImage: '/portfolio/watsu-hydrotherapy-wall-card.png',
    wallImageFit: 'cover',
    wallGroup: 'watsu',
    imageFit: 'cover',
    mediaOnlyDetail: true,
    detailVideo: '/portfolio/watsu-detail-video.mp4',
    gallery: [
      '/portfolio/watsu-detail-01.png',
      '/portfolio/watsu-detail-02.png',
      '/portfolio/watsu-detail-03.png',
      '/portfolio/watsu-detail-04.png',
      '/portfolio/watsu-detail-05.png',
      '/portfolio/watsu-detail-06.png',
      '/portfolio/watsu-detail-07.png',
      '/portfolio/watsu-detail-08.png',
    ],
    role: {
      en: 'Product direction, user research, ergonomic form, component breakdown',
      zh: '产品方向、用户研究、人机形态、组件拆解',
    },
    summary: {
      en: 'A hydrotherapy training wearable exploring how standardized cues can improve therapist-patient safety and trust in Watsu scenarios.',
      zh: '面向 Watsu 水疗场景的训练穿戴辅具，探索标准化提示如何提升安全感与信任感。',
    },
    evidence: {
      en: ['User interviews', 'Hydrotherapy scenario mapping', 'Organic ergonomic form', 'Vibration feedback logic'],
      zh: ['用户访谈', '水疗场景映射', '有机人机形态', '振动反馈逻辑'],
    },
  },
  {
    id: 'cup-cup',
    category: 'concept',
    title: { en: "The Cup's Cup", zh: '杯中杯饮水辅具' },
    type: { en: 'Assistive Product / Patent Applied', zh: '辅助产品 / 专利申请' },
    year: '2018-2019',
    image: '/portfolio/cup-cup-orbit-square.png',
    imageFit: 'cover',
    wallImage: '/portfolio/cup-cup-wall-card.png',
    wallImageFit: 'cover',
    gallery: [
      '/portfolio/cup-cup-detail-01.png',
      '/portfolio/cup-cup-detail-02.png',
      '/portfolio/cup-cup-detail-03.png',
      '/portfolio/cup-cup-detail-04.png',
      '/portfolio/cup-cup-detail-05.png',
      '/portfolio/cup-cup-detail-06.png',
      '/portfolio/cup-cup-detail-07.png',
      '/portfolio/cup-cup-detail-08.png',
    ],
    role: {
      en: 'Pain-point reframing, use flow, physical product design',
      zh: '痛点重构、使用流程、实体产品设计',
    },
    summary: {
      en: 'A drinking aid reframing assisted drinking as a calmer, safer, and more dignified everyday action.',
      zh: '把辅助饮水重构为更安全、更自然、更有尊严的日常动作。',
    },
    evidence: {
      en: ['Operation flow', 'Usage comparison', 'Patent-applied direction', 'Assistive-object design'],
      zh: ['操作流程', '使用对比', '专利申请方向', '辅助物件设计'],
    },
  },
  {
    id: 'xiaomi-airdots-youth',
    category: 'production',
    fullBleedGallery: true,
    title: { en: 'Mi AirDots Youth Edition', zh: '小米 AirDots 青春版' },
    type: { en: 'CMF / True wireless earphones', zh: 'CMF / 真无线耳机' },
    year: '2022',
    image: airDotsCover,
    imageFit: 'cover',
    mediaOnlyDetail: true,
    hideDetailMediaLabel: true,
    gallery: [
      { src: airDotsCover, portraitSrc: '/portfolio/cmf-studies/airdots-portrait.png' },
      { study: 'airdots-board', src: '/portfolio/airdots/11-en.webp' },
      { study: 'airdots-black', src: '/portfolio/airdots/12-en.webp' },
      { study: 'airdots-white', src: '/portfolio/airdots/white-en.webp' },
      study('drawing', 'drawing-perspective'),
      { study: 'airdots-marking', src: '/portfolio/airdots/14-en.webp' },
    ],
    role: { en: 'Colour, materials and finishes', zh: '色彩、材料与表面工艺' },
    summary: { en: 'A closer look at the finishes, assembly and markings of the AirDots family, ending with the Youth Edition charging case.', zh: '从黑色外壳的光泽开始，沿 AirDots 系列的零件、装配关系，一直看到青春版充电盒底部的镭雕。' },
    source: { en: 'CMF studies, assembly drawings and marking artwork', zh: 'CMF 设计资料、装配线稿与镭雕图档' },
    evidence: { en: ['Colour study', 'Part finishes', 'Assembly views', 'Laser marking'], zh: ['色彩研究', '零件工艺', '装配视图', '镭雕图档'] },
  },
  {
    id: 'heart-bracelet',
    category: 'concept',
    title: { en: 'Xiaomi Smartwatch', zh: '小米手表' },
    type: { en: 'CMF Design', zh: 'CMF 设计' },
    year: '2022-2023',
    image: '/portfolio/capstone-watch-wall-card.png',
    imageFit: 'contain',
    hiddenFromArchive: true,
    mediaOnlyDetail: true,
    hideDetailMediaLabel: true,
    gallery: watchSlides,
    role: { en: 'CMF Design', zh: 'CMF 设计' },
    summary: { en: 'Like deep water, the polished bezel shifts from ink blue to near-black as it turns. The matte strap softens the contrast, while a fine cyan accent marks the side button.', zh: '抛光表圈转动时，色泽如深水般从墨蓝渐近黑色。哑光表带柔化了对比，一抹青色勾勒出侧键。' },
    evidence: { en: ['Watch CMF', 'Watch Face & Side Button', 'Signed Limit Samples'], zh: ['手表 CMF', '表盘与侧键', '限度样签样'] },
    source: { en: 'LS11-P / Ink Blue', zh: 'LS11-P / 墨蓝' },
  },
  {
    id: 'opera-ruler',
    category: 'concept',
    title: { en: 'Sichuan Opera · Huaxi Cloud-Shaped Drawing Board', zh: '川剧·画戏云形板' },
    type: { en: 'Cultural Learning Toy / Drawing Tool', zh: '文化启蒙玩具 / 绘画工具' },
    year: '2019-2020',
    image: '/portfolio/sichuan-opera-huaxi-cover-wide.png',
    imageFit: 'cover',
    wallImage: '/portfolio/sichuan-opera-huaxi-cover-wide.png',
    wallImageFit: 'cover',
    hideDetailMediaLabel: true,
    gallery: [
      { src: '/portfolio/sichuan-opera-huaxi-detail-01.png', className: 'detail-media-product-wide-frame' },
      { src: '/portfolio/sichuan-opera-huaxi-detail-02.png', className: 'detail-media-product-wide-frame' },
      { src: '/portfolio/sichuan-opera-huaxi-detail-03.png', className: 'detail-media-product-wide-frame' },
      { src: '/portfolio/sichuan-opera-huaxi-detail-04.png', className: 'detail-media-product-wide-frame' },
      { src: '/portfolio/sichuan-opera-huaxi-detail-05.png', className: 'detail-media-product-wide-frame' },
    ],
    role: {
      en: 'Cultural translation, toy interaction, form and kit design · Two-designer team',
      zh: '文化转译、玩具交互、形态与套件设计 · 2 人设计团队',
    },
    summary: {
      en: 'A modular drawing toy that translates Sichuan Opera mask colors, contours, and character symbolism into cloud-shaped rulers children can trace and combine into animal forms.',
      zh: '一套把川剧脸谱的色彩、纹样与性格象征转译为云形画尺的儿童绘画玩具，让孩子描摹并组合出不同动物图形。',
    },
    evidence: {
      en: ['Sichuan Opera heritage translation', 'Five-color mask system', 'Modular tracing interaction', 'Animal-form composition'],
      zh: ['川剧非遗转译', '五色脸谱系统', '模块化描摹交互', '动物图形组合'],
    },
  },
  {
    id: 'capstone-device',
    category: 'concept',
    title: { en: 'Capstone AI Device Concept', zh: 'Capstone AI 设备概念' },
    type: { en: 'AI Hardware / Service Concept', zh: 'AI 硬件 / 服务概念' },
    year: '2026',
    image: '/portfolio/capstone-device-views.png',
    wallImage: '/portfolio/capstone-watch-wall-card.png',
    wallImageFit: 'cover',
    gallery: ['/portfolio/capstone-device-views.png', '/portfolio/capstone-device-render.jpg', '/portfolio/capstone-device-export.jpg', '/portfolio/capstone-cover.jpg'],
    role: {
      en: 'Device scenario, concept framing, service narrative',
      zh: '设备场景、概念框定、服务叙事',
    },
    summary: {
      en: 'A capstone-stage device concept exploring how physical hardware and AI guidance can work together in one rehearsal workflow.',
      zh: 'Capstone 阶段的设备概念，探索实体硬件与 AI 引导如何在演练流程里协同。',
    },
    evidence: {
      en: ['Device render', 'GLB/STL evidence', 'Scenario video', 'AI service framing'],
      zh: ['设备渲染', 'GLB/STL 证据', '场景视频', 'AI 服务框定'],
    },
  },
  {
    id: 'xiaomi-cmf',
    category: 'production',
    title: { en: 'Bone-conduction Earphones', zh: '骨传导耳机' },
    type: { en: 'CMF / Mass Production', zh: 'CMF / 量产' },
    year: '2022-2023',
    image: '/portfolio/xiaomi-cmf-first-gen-remastered.jpg',
    imageFit: 'contain',
    wallImageFit: 'cover',
    gallery: [
      { bonePanel: 'cover', src: '/portfolio/xiaomi-bone-conduction-01.png', className: 'detail-media-fit-light' },
      { bonePanel: 'graphite', src: '/portfolio/bone-cmf/graphite-materials.webp' },
      { bonePanel: 'sunrise', src: '/portfolio/bone-cmf/sunrise-materials.webp' },
      { src: '/portfolio/xiaomi-bone-conduction-product.jpg', className: 'detail-media-fit-light detail-media-product-white' },
      { bonePanel: 'spec', src: '/portfolio/xiaomi-bone-conduction-02.png' },
      { bonePanel: 'fit', src: '/portfolio/bone-cmf/fit-1.webp' },
    ],
    role: {
      en: 'CMF design, color rationale, material and finish specification',
      zh: 'CMF 设计、色彩逻辑、材料与工艺规格',
    },
    summary: {
      en: 'A mass-produced earphone CMF project involving color rationale, Pantone/material/finish details, laser engraving, and production documentation.',
      zh: '量产耳机 CMF 项目，涉及色彩理由、Pantone/材料/表面工艺、镭雕与生产文档。',
    },
    evidence: {
      en: ['Launched product', 'Pantone and material specs', 'Laser engraving process', 'Supplier-facing documentation'],
      zh: ['上市产品', 'Pantone 与材料规格', '镭雕工艺', '供应链文档'],
    },
  },
  {
    id: 'cat-turntable',
    category: 'production',
    title: { en: 'Composite Turntable Pet Toy', zh: '复合转盘猫玩具' },
    type: { en: 'Mass-produced Product / Pet Toy', zh: '量产产品 / 宠物玩具' },
    year: '2021-2022',
    image: '/portfolio/cat-turntable-lifestyle-realistic.png',
    mediaOnlyDetail: true,
    gallery: [
      '/portfolio/cat-toy-detail-01.png',
      '/portfolio/cat-toy-detail-02.png',
      '/portfolio/cat-toy-detail-03.png',
      '/portfolio/cat-toy-detail-04.png',
      '/portfolio/cat-toy-detail-05.png',
    ],
    role: {
      en: 'Product design, cost-down strategy, commercial canvas',
      zh: '产品设计、降本策略、商业画布',
    },
    summary: {
      en: 'A launched pet-toy project using behavior mapping, function extraction, reuse strategy, and a space-travel metaphor.',
      zh: '已上市宠物玩具项目，结合宠物行为图谱、功能提取、复用降本和太空旅行隐喻。',
    },
    evidence: {
      en: ['Mass-produced / launched', 'Pet behavior map', 'Cost-down reuse logic', 'Commercial canvas'],
      zh: ['量产/上市', '宠物行为图谱', '复用降本逻辑', '商业画布'],
    },
  },
  {
    id: 'smart-waste',
    category: 'production',
    title: { en: 'Portable Business Case', zh: '便携式业务手提箱' },
    type: { en: 'Portable Product / Business Equipment', zh: '便携式产品 / 业务设备' },
    year: '2024-2025',
    image: '/portfolio/portable-business-case-01.png',
    imageFit: 'cover',
    hideDetailMediaLabel: true,
    gallery: [
      '/portfolio/portable-business-case-01.png',
      '/portfolio/portable-business-case-02.png',
      '/portfolio/portable-business-case-03.png',
      '/portfolio/portable-business-case-05.png',
      '/portfolio/portable-business-case-04.png',
      '/portfolio/portable-business-case-06.png',
      { caseExperience: true, src: '/portfolio/cmf-studies/action-1.webp' },
    ],
    mediaNarrative: [
      null,
      {
        en: 'Industrial recycling equipment cannot follow a sales team into a meeting room. The case compresses a full warehouse intake workflow into a portable, hands-on demonstration.',
        zh: '大型固废回收设备无法随业务团队进入会议室。手提箱把完整的仓储入库流程压缩成可携带、可在桌面实际操作的演示终端。',
      },
      null,
      {
        en: 'I replaced the central latch with two rotary latches to make locking a more deliberate step. Magnets help keep the slim lid closed if the latches are left undone.',
        zh: '我把中央锁扣改为双侧旋钮，让上锁动作更明确。即使忘了上锁，磁吸也能先稳住薄盖。',
      },
      null,
      {
        en: 'The finished ABS product turns a large industrial process into a meeting-room experience. I led form, CMF, internal layout, HMI, and opening logic while coordinating software, electronics, assembly, and suppliers through delivery.',
        zh: '最终量产的 ABS 产品，把庞大的工业流程带进了会议室。我负责造型、CMF、内部布局、人机交互与开合逻辑，并以项目经理身份推动软件、硬件、装配及供应商协同落地。',
      },
    ],
    mediaAnnotations: {
      '/portfolio/portable-business-case-05.png': [
        {
          point: [18.7, 50.5],
          label: [12.5, 18.5],
          side: 'left',
          title: { en: 'Left rotary latch', zh: '左侧旋转锁扣' },
          body: { en: 'Rotate outward to release the lid.', zh: '向外旋转，释放箱盖。' },
        },
        {
          point: [68.2, 52],
          label: [76, 10.5],
          side: 'right',
          title: { en: 'Right rotary latch', zh: '右侧旋转锁扣' },
          body: { en: 'Both sides unlock before opening.', zh: '双侧解锁后开启箱体。' },
        },
      ],
      '/portfolio/portable-business-case-06.png': [
        {
          point: [57.2, 68.5],
          label: [71.8, 77],
          side: 'right',
          title: { en: 'RFID authorization', zh: 'RFID 权限确认' },
          body: { en: 'Authorized staff enter and confirm records.', zh: '专业人员刷卡进入并复核数据。' },
        },
        {
          point: [50.5, 32.5],
          label: [24.5, 11.5],
          side: 'left',
          title: { en: 'Touchscreen', zh: '业务触控屏' },
          body: { en: 'Select material and review live weight data.', zh: '选择废料类别并核对实时重量。' },
        },
        {
          point: [43.5, 56],
          label: [35.9, 90],
          side: 'center',
          title: { en: 'Simulated weighing', zh: '模拟称重台' },
          body: { en: 'Place a sample to rehearse the intake step.', zh: '放置样品，演示真实入库称重。' },
        },
        {
          point: [32, 37.5],
          label: [19.5, 32],
          side: 'left',
          title: { en: 'Work phone', zh: '工作手机' },
          body: { en: 'Receives the confirmed intake record.', zh: '接收确认后的入库记录。' },
        },
        {
          point: [31, 52.5],
          label: [22, 55],
          side: 'left',
          title: { en: 'QR scanner', zh: '二维码扫描' },
          body: { en: 'Scans the record for workflow handoff.', zh: '扫描记录，完成流程衔接。' },
        },
        {
          point: [72.2, 54],
          label: [87.5, 52],
          side: 'right',
          title: { en: 'Side label output', zh: '侧置标签打印' },
          body: { en: 'Prints the label attached to the material.', zh: '输出标签并粘贴到物料上。' },
        },
        {
          point: [67.8, 35],
          label: [76.5, 31],
          side: 'right',
          title: { en: 'Power and status', zh: '电源与状态' },
          body: { en: 'Shows charge and operating state.', zh: '显示电量、指示灯与运行状态。' },
        },
      ],
    },
    role: {
      en: 'Industrial design lead and project management: form, internal layout, HMI, opening logic, CMF, and cross-team delivery',
      zh: '工业设计主导与项目管理：造型、内部布局、人机交互、开合逻辑、CMF 与跨团队落地',
    },
    summary: {
      en: 'A mass-produced ABS demonstration terminal that compresses a full solid-waste intake workflow into a portable case for customer meetings.',
      zh: '一套以 ABS 量产落地的移动演示终端，把完整的固废入库流程压缩进可带到客户会议现场的手提箱。',
    },
    evidence: {
      en: ['Portable product form', 'Business-use scenario', 'Storage and organization', 'Ordered detail views'],
      zh: ['便携式产品形态', '业务使用场景', '收纳与组织', '按顺序的细节视图'],
    },
  },
  {
    id: 'wafer-crusher',
    category: 'production',
    title: { en: 'Wafer Crusher', zh: '晶圆破碎机' },
    type: { en: 'Industrial Design / Commercial Equipment', zh: '工业设计 / 商业设备' },
    year: '2025',
    role: { en: 'Industrial Design Lead', zh: '工业设计主导' },
    image: '/portfolio/wafer-crusher/01-opening.png',
    imageFit: 'cover',
    mediaOnlyDetail: true,
    hideDetailMediaLabel: true,
    annotationExitOnLeave: true,
    annotationEnterFromEdge: true,
    gallery: [
      { src: '/portfolio/wafer-crusher/01-opening.png', width: 1916, height: 821, className: 'detail-media-native-frame' },
      { src: '/portfolio/wafer-crusher/02-factory-grounded-hd-v13.png', width: 3200, height: 1800, className: 'detail-media-native-frame' },
      { src: '/portfolio/wafer-crusher/03-guide-grounded-v11.png', width: 3360, height: 1440, className: 'detail-media-native-frame' },
      { src: '/portfolio/wafer-crusher/04-feed-detail.png', width: 2520, height: 1080, className: 'detail-media-native-frame' },
      { src: '/portfolio/wafer-crusher/05-control.png', width: 2560, height: 1096, className: 'detail-media-native-frame' },
      { src: '/portfolio/wafer-crusher/06-enclosure.png', width: 3984, height: 1707, className: 'detail-media-native-frame' },
    ],
    mediaAnnotations: {
      '/portfolio/wafer-crusher/03-guide-grounded-v11.png': [
        {
          point: [35.12, 38.06], label: [18.15, 27.08], bends: [[28.27, 27.08]], side: 'left',
          title: { en: 'Control panel', zh: '控制面板' },
          body: { en: 'Screen · buttons · status light', zh: '屏幕 · 实体按钮 · 状态灯' },
        },
        {
          point: [53.27, 36.11], label: [69.2, 8.54], bends: [[56.25, 8.54], [56.25, 22.57]], side: 'right',
          title: { en: 'Feed area', zh: '投料区域' },
          body: { en: 'Opening · hopper · warning markings', zh: '入口 · 料斗 · 警示标识' },
        },
        {
          point: [46.43, 72.22], label: [18.15, 63.54], bends: [[29.17, 63.54]], side: 'left',
          title: { en: 'Viewing windows & retrieval doors', zh: '观察窗 & 取料门' },
          body: { en: 'Windows · paired doors · handles', zh: '观察窗 · 双柜门 · 把手' },
        },
        {
          point: [70, 35], label: [83.9, 32], bends: [[79, 32]], side: 'right',
          title: { en: 'Service door', zh: '检修门' },
          body: { en: 'Side access panel', zh: '侧面检修区域' },
        },
        {
          point: [74.11, 79.86], label: [83.9, 73.61], bends: [[80.95, 73.61]], side: 'right',
          title: { en: 'Side openings', zh: '侧面孔位' },
          body: { en: 'Arrangement of side openings', zh: '侧面开孔的布局' },
        },
        {
          point: [62.89, 92.5], label: [83.9, 91.53], bends: [[73.21, 91.53]], side: 'right',
          title: { en: 'Adjustable feet', zh: '可调支脚' },
          body: { en: 'Support at the base', zh: '设备底部支撑' },
        },
      ],
    },
    mediaNarrative: [
      null,
      {
        en: 'The factory views establish the relationship between the equipment, people, and its surroundings. The following guide locates the visible exterior areas before moving into close-up views.',
        zh: '通过人与设备、工厂环境建立整机的场景关系，再用标签导览定位外部区域，逐步进入局部细节。',
      },
      null,
      {
        en: 'The feed-area close-up focuses on the opening, hopper, and warning markings. The next view shows the arrangement of the screen, physical buttons, and status light; its existing screen content is retained as source artwork, not a description of wafer-processing functions.',
        zh: '投料区特写聚焦入口、料斗与警示标识。接下来展示屏幕、实体按钮与状态灯的排列；屏幕保留原始素材内容，仅用于展示控制面板布局，不作为晶圆处理功能的说明。',
      },
      null,
      {
        en: 'The closing detail view brings the yellow side line, cabinet seams, openings, and support feet into focus. The equipment geometry, materials, and markings remain unchanged from the source images.',
        zh: '最后聚焦侧面黄色折线、柜体分缝、孔位与支脚。设备形态、材质及原有标识均保留，仅调整展示背景与构图。',
      },
    ],
    summary: {
      en: 'A wafer crusher presented through people, factory context, an exterior guide, and close-up views of the feed area, control panel, and enclosure.',
      zh: '从人与设备的场景关系出发，通过整机导览、投料区域、控制面板与外壳细节，展示晶圆破碎机的产品形态。',
    },
    evidence: {
      en: ['Factory context', 'Exterior guide', 'Feed-area detail', 'Control layout', 'Enclosure details'],
      zh: ['工厂场景', '整机导览', '投料区域细节', '控制面板布局', '外壳与支脚细节'],
    },
    source: {
      en: 'Original UFEI equipment renders and scene composites',
      zh: 'UFEI 原始设备渲染与场景合成',
    },
  },
  {
    id: 'horizontal-precision-storage',
    category: 'production',
    title: { en: 'Horizontal High-Precision Cabinet', zh: '卧式高精度柜' },
    type: { en: 'Industrial Equipment / Waste Weighing', zh: '工业设备 / 固废称重' },
    year: '2024-2025',
    role: { en: 'Industrial Design Lead', zh: '工业设计主导' },
    image: '/portfolio/horizontal-precision-storage/perspective.png',
    imageFit: 'contain',
    detailVideo: '/portfolio/horizontal-precision-storage/demo.mp4',
    detailVideoPoster: '/portfolio/horizontal-precision-storage/studio.png',
    summary: {
      en: 'The cabinet collects and weighs solid waste. Material goes in through the top. An angled front panel lets operators tap their card and read the weight from the same position.',
      zh: '这款卧式柜用于固废投放与称重。投料口设在顶部，刷卡区和显示屏集中在前侧的斜面上，便于操作员站在柜前刷卡、读数。',
    },
  },
  {
    id: 'vertical-precision-storage',
    category: 'production',
    title: { en: 'Vertical High-Precision Cabinet', zh: '立式高精度柜' },
    type: { en: 'Industrial Equipment / Material Sorting', zh: '工业设备 / 分类投料' },
    year: '2024',
    role: { en: 'Industrial Design Lead', zh: '工业设计主导' },
    image: '/portfolio/vertical-precision-storage/workshop.png',
    mediaOnlyDetail: true,
    hideDetailMediaLabel: true,
    detailLead: {
      en: "I grouped the screen, card reader and scanner on the left, leaving the right side for six numbered compartments. Operators can find the right inlet without leaving the front of the cabinet.",
      zh: "我把屏幕、刷卡区和扫码器集中在左侧，右侧留给六个仓位。操作员站在柜前，就能对照编号找到投料口。",
    },
    source: { en: "Small inlets, full doors", zh: "投料开小口，清运开大门" },
    gallery: [
      {
        src: '/portfolio/vertical-precision-storage/workshop.png',
        width: 1672, height: 941,
        className: 'detail-media-native-frame',
        alt: { en: 'Vertical High-Precision Cabinet', zh: '立式高精度柜' },
      },
      {
        src: '/portfolio/vertical-precision-storage/select-six.png',
        width: 1671, height: 941,
        className: 'detail-media-native-frame',
        alt: { en: "The operator selects compartment 6 for stainless steel", zh: "操作员在屏幕上轻触 6 号不锈钢选项" },
      },
      {
        src: '/portfolio/vertical-precision-storage/front.png',
        width: 2560, height: 1440,
        className: 'detail-media-native-frame detail-media-product-white',
        alt: { en: "Six doors, each with a smaller inlet near the top", zh: "六扇编号柜门，每扇门上方各有一个小投料口" },
      },
    ],
    mediaNarrative: [
      null,
      {
        en: "Operators pour material through the small inlet near the top of each door. The full door opens only for collection.",
        zh: "平时，操作员从柜门上方的小口倒入物料。只有清运时，才需要打开整扇柜门。",
      },
      null,
    ],
    summary: {
      en: 'Six numbered compartments share one control panel.',
      zh: '六个编号仓位，共用一个操作区。',
    },
  },
  {
    id: 'ufei-precision-cabinet',
    category: 'production',
    title: { en: 'Miro AI Rehearsal System', zh: 'Miro AI 演练系统' },
    type: { en: 'AI Product / Web / Backend', zh: 'AI 产品 / Web / 后端' },
    year: '2026',
    image: '/portfolio/miro-new-cover.png',
    imageFit: 'cover',
    gallery: [
      '/portfolio/miro-new-cover.png',
      '/portfolio/miro-software-detail-01.png',
      '/portfolio/miro-software-detail-02.png',
      '/portfolio/miro-software-detail-03.png',
      '/portfolio/miro-software-detail-04.png',
      '/portfolio/miro-software-detail-05.png',
      '/portfolio/miro-software-detail-06.png',
      '/portfolio/miro-software-detail-07.png',
      '/portfolio/miro-software-detail-08.png',
    ],
    detailMediaLabel: { en: 'Software system', zh: '软件系统' },
    launchNote: {
      en: 'Miro turns cross-cultural business rehearsal into a structured AI coaching flow, where users can practice difficult conversations, review repeated risks, and enter the system through a clear digital product story.',
      zh: 'Miro 将跨文化沟通训练拆成可复盘的 AI 演练流程，让用户先练习高压对话，再回看风险信号与改进路径。',
    },
    role: {
      en: 'Product definition, UX structure, frontend prototype, AI workflow, deployment validation',
      zh: '产品定义、UX 结构、前端原型、AI 流程、部署验证',
    },
    summary: {
      en: 'A cross-cultural communication rehearsal product that moves beyond translation into pragmatics, pacing, taboo phrasing, and longitudinal improvement.',
      zh: '一个跨文化沟通演练产品，不只处理翻译，还处理语用、节奏、禁忌表达和长期提升。',
    },
    evidence: {
      en: ['Static frontend plus FastAPI backend', 'Supabase auth and database', 'Vercel and ECS deployment path', 'PRD, schema, governance and handoff docs'],
      zh: ['静态前端与 FastAPI 后端', 'Supabase 认证与数据库', 'Vercel 与 ECS 部署路径', 'PRD、Schema、治理与交付文档'],
    },
  },
  {
    id: 'cmf-electronics',
    category: 'production',
    title: { en: 'CMF Electronics Archive', zh: '电子产品 CMF 档案' },
    type: { en: 'CMF / Supplier Documentation', zh: 'CMF / 供应链文档' },
    year: '2022-2023',
    image: '/portfolio/cmf-electronics-source-cover.jpg',
    imageFit: 'contain',
    wallImage: '/portfolio/capstone-watch-wall-card.png',
    wallImageFit: 'cover',
    gallery: ['/portfolio/cmf-electronics-source-cover.jpg', '/portfolio/cmf-earbuds-source.jpg', '/portfolio/cmf-material-source.jpg'],
    role: {
      en: 'Color, material, finish, and production communication',
      zh: '色彩、材料、表面工艺与生产沟通',
    },
    summary: {
      en: 'A supporting archive for electronics CMF decisions, supplier communication, and finish documentation.',
      zh: '电子产品 CMF 决策、供应链沟通和工艺文档的支持性档案。',
    },
    evidence: {
      en: ['CMF decision making', 'Supplier-facing detail', 'Finish specification', 'Production communication'],
      zh: ['CMF 决策', '供应链细节', '表面工艺规格', '生产沟通'],
    },
  },
  {
    id: 'cbs5502',
    category: 'research',
    title: { en: 'Feel Disambiguation NLP', zh: 'Feel 词义消歧 NLP' },
    type: { en: 'Computational Linguistics / Data Pipeline', zh: '计算语言学 / 数据流程' },
    year: '2026',
    image: '/portfolio/cbs5502-evidence-board.png',
    wallImage: '/portfolio/cbs5502-nlp-wall-card.png',
    wallImageFit: 'cover',
    gallery: ['/portfolio/cbs5502-evidence-board.png', '/portfolio/cbs5502-data-cleaning.png', '/portfolio/cbs5502-montage.png'],
    role: {
      en: 'Data cleaning, annotation rules, feature extraction, reproducible handoff',
      zh: '数据清洗、标注规则、特征提取、可复现交付',
    },
    summary: {
      en: 'A computational linguistics project disambiguating the English verb feel in MBTI-related online text.',
      zh: '一个计算语言学项目，在 MBTI 相关在线文本里区分 feel 的不同语义。',
    },
    evidence: {
      en: ['8,675 raw rows', '421,757 post segments', '18,636 kept feel sentences', '400-row gold review'],
      zh: ['8,675 条原始数据', '421,757 个帖子片段', '18,636 条保留 feel 句', '400 条 Gold Review'],
    },
  },
  {
    id: 'miro-governance',
    category: 'research',
    title: { en: 'Miro AI Governance Notes', zh: 'Miro AI 治理文档' },
    type: { en: 'AI Governance / Product Architecture', zh: 'AI 治理 / 产品架构' },
    year: '2026',
    image: '/portfolio/miro-hifi-overview.jpg',
    wallImage: '/portfolio/daima-work-cover-01.png',
    wallGroup: 'miro',
    gallery: [
      '/portfolio/miro-software-detail-01.png',
      '/portfolio/miro-software-detail-02.png',
      '/portfolio/miro-software-detail-03.png',
      '/portfolio/miro-software-detail-04.png',
      '/portfolio/miro-software-detail-05.png',
      '/portfolio/miro-software-detail-06.png',
      '/portfolio/miro-software-detail-07.png',
      '/portfolio/miro-software-detail-08.png',
    ],
    detailMediaLabel: { en: 'Software system', zh: '软件系统' },
    role: {
      en: 'Flow/state/API mapping, governance notes, deployment checklist',
      zh: '流程/状态/API 映射、治理说明、部署清单',
    },
    summary: {
      en: 'The research-facing side of Miro: schemas, state maps, AI/data governance, deployment checks, and handoff documentation.',
      zh: 'Miro 的研究与架构侧：Schema、状态图、AI/数据治理、部署检查和交付文档。',
    },
    evidence: {
      en: ['Flow and state maps', 'API/schema docs', 'AI/data governance', 'Deployment checklist'],
      zh: ['流程与状态图', 'API/Schema 文档', 'AI/数据治理', '部署检查清单'],
    },
  },
  {
    id: 'tcm-systems',
    category: 'research',
    title: { en: 'Classical Formula Network', zh: '古籍方剂网络' },
    type: { en: 'Data Visualization / Knowledge System', zh: '数据可视化 / 知识系统' },
    year: '2025',
    image: '/portfolio/tcm-full-process-board.png',
    wallGroup: 'tcm',
    gallery: ['/portfolio/tcm-full-process-board.png', '/portfolio/tcm-graph-clean.jpg'],
    role: {
      en: 'Ancient-text processing, co-occurrence matrix, graph exploration',
      zh: '古籍处理、共现矩阵、图谱探索',
    },
    summary: {
      en: 'A systems view of classical formulas and herbs, testing how historical relationships can be visualized and reasoned through data.',
      zh: '从系统角度组织古籍方剂与药材，测试历史关系如何通过数据可视化推理。',
    },
    evidence: {
      en: ['Ben Cao Gang Mu', 'Huangdi Neijing', 'Jun-Chen-Zuo-Shi hierarchy', 'ECharts prototypes'],
      zh: ['本草纲目', '黄帝内经', '君臣佐使层级', 'ECharts 原型'],
    },
  },

  {
    id: 'food-health-model',
    category: 'research',
    title: { en: 'Food Health Feedback Model', zh: '食物健康反馈模型' },
    type: { en: 'Health Data Model / UX Logic', zh: '健康数据模型 / UX 逻辑' },
    year: '2026',
    image: '/portfolio/food-health-feedback-model-board.png',
    wallImage: '/portfolio/daima-work-cover-02.png',
    wallGroup: 'palifood',
    gallery: [
      '/portfolio/food-health-feedback-model-board.png',
      '/portfolio/palifood-handheld-fresh.png',
    ],
    role: {
      en: 'Recognition flow, health feedback structure, prototype validation',
      zh: '识别流程、健康反馈结构、原型验证',
    },
    summary: {
      en: 'The logic layer behind Pai Li Shi: how capture, recognition, feedback, and social expression fit into one mobile loop.',
      zh: '拍立食背后的逻辑层：拍摄、识别、反馈和社交表达如何形成移动端闭环。',
    },
    evidence: {
      en: ['Recognition flow', 'Feedback model', 'Mobile validation', 'Prototype archive'],
      zh: ['识别流程', '反馈模型', '移动端验证', '原型归档'],
    },
  },
  ...collection,
];

const projectShortCopy = {
  palifood: {
    en: 'Mobile food-recognition flow from capture to health feedback.',
    zh: '从拍摄识别到健康反馈的移动端体验。',
  },

  'tcm-kg': {
    en: 'Classical medicine knowledge graph for cultural education.',
    zh: '面向文化教育的中医药知识图谱。',
  },
  'offer-quest': {
    en: 'Structured job-learning dashboard with maps and review loops.',
    zh: '用地图和复习节奏组织求职学习。',
  },
  sport: {
    en: 'Local-first fitness form coach with camera pose tracking and reports.',
    zh: '本地优先的摄像头姿态训练质检与报告系统。',
  },
  momenta: {
    en: 'SwiftUI AI music prototype with context-signal and interaction evidence.',
    zh: 'SwiftUI AI 音乐原型，以及情境信号与交互证据。',
  },
  'miro-hardware': {
    en: 'Physical Miro device concept with wearable presence and CMF direction.',
    zh: '围绕佩戴存在感与 CMF 方向展开的 Miro 实体设备概念。',
  },
  'cross-ripple': {
    en: 'Hydrotherapy wearable concept built around safety cues.',
    zh: '围绕水疗安全提示建立的穿戴概念。',
  },
  'cup-cup': {
    en: 'Assistive drinking object for safer everyday care.',
    zh: '让辅助饮水更安全自然的日用辅具。',
  },
  'heart-bracelet': {
    en: 'Xiaomi Smartwatch / LS11-P / Ink Blue',
    zh: '小米手表 / LS11-P / 墨蓝',
  },
  'opera-ruler': {
    en: 'Cloud-shaped drawing rulers turn Sichuan Opera masks into traceable, combinable cultural play.',
    zh: '用可描摹、可组合的云形画尺，把川剧脸谱转化为儿童文化游戏。',
  },
  'capstone-device': {
    en: 'AI hardware/service concept for guided rehearsal workflows.',
    zh: '面向引导演练流程的 AI 硬件服务概念。',
  },
  'xiaomi-cmf': {
    en: 'Mass-production CMF work with color, material, and finish logic.',
    zh: '覆盖色彩、材料与工艺逻辑的量产 CMF。',
  },
  'cat-turntable': {
    en: 'Launched pet toy with behavior mapping and cost-down reuse.',
    zh: '结合行为洞察与降本复用的量产宠物玩具。',
  },
  'smart-waste': {
    en: 'Portable business case focused on carry logic, enclosure structure, and organized storage.',
    zh: '围绕携带逻辑、箱体结构与收纳组织展开的便携式业务手提箱。',
  },
  'ufei-precision-cabinet': {
    en: 'AI rehearsal system for cross-cultural communication and review.',
    zh: '面向跨文化沟通的 AI 演练与复盘系统。',
  },
  'cmf-electronics': {
    en: 'Electronics CMF archive for material and supplier communication.',
    zh: '用于材料和供应链沟通的电子产品 CMF 档案。',
  },
  cbs5502: {
    en: 'NLP pipeline turning raw online text into reviewable evidence.',
    zh: '把在线文本清洗成可复核证据的 NLP 流程。',
  },
  'miro-governance': {
    en: 'AI product governance notes for flow, schema, and deployment.',
    zh: '围绕流程、Schema 和部署的 AI 产品治理文档。',
  },
  'tcm-systems': {
    en: 'Formula and herb network for exploring historical relationships.',
    zh: '用于探索古籍方药关系的网络系统。',
  },

  'food-health-model': {
    en: 'Recognition, feedback, and social expression as one mobile loop.',
    zh: '把识别、反馈和社交表达组织成移动闭环。',
  },
};

const workMenuCategories = [
  {
    "id": "industrial",
    "title": {
      "zh": "B 端设备",
      "en": "B2B Equipment"
    },
    "projectIds": [
      "wafer-crusher",
      "smart-waste",
      "horizontal-precision-storage",
      "vertical-precision-storage",
      "horizontal-cabinet"
    ]
  },
  {
    "id": "cmf",
    "title": {
      "zh": "消费电子 CMF",
      "en": "Consumer Electronics CMF"
    },
    "projectIds": [
      "xiaomi-cmf",
      "xiaomi-airdots-youth",
      "heart-bracelet",
      "cmf-electronics"
    ]
  },
  {
    "id": "ai-products",
    "title": {
      "zh": "AI 产品",
      "en": "AI Products"
    },
    "projectIds": [
      "miro",
      "palifood",
      "momenta",
      "sport",
      "offer-quest"
    ]
  },
  {
    "id": "children-pets",
    "title": {
      "zh": "儿童与宠物",
      "en": "Kids & Pets"
    },
    "projectIds": [
      "cat-turntable",
      "juice",
      "bowl",
      "plate",
      "crocodile",
      "slide-scratcher",
      "fission-ball",
      "teether",
      "pacifier-clip"
    ]
  },
  {
    "id": "feeding",
    "title": {
      "zh": "餐具与生活用品",
      "en": "Everyday Products"
    },
    "projectIds": [
      "training-cup",
      "dipping-spoon",
      "suction-utensils",
      "bib",
      "styling-iron"
    ]
  },
  {
    "id": "research",
    "title": {
      "zh": "研究与系统",
      "en": "Research"
    },
    "projectIds": [
      "food-health-model",
      "tcm-kg",
      "cbs5502"
    ]
  },
  {
    "id": "graphics",
    "title": {
      "zh": "视觉设计",
      "en": "Visual Design"
    },
    "projectIds": [
      "illustrations"
    ]
  },
  {
    "id": "concept-products",
    "title": {
      "zh": "概念产品",
      "en": "Concept Products"
    },
    "projectIds": [
      "momenta-touch",
      "miro-hardware",
      "cross-ripple",
      "cup-cup",
      "interactive-speaker",
      "opera-ruler",
      "cheese-scratcher"
    ]
  }
];

const workMenuProjectLabels = {
  'vertical-precision-storage': { en: 'Vertical High-Precision Cabinet', zh: '立式高精度柜' },
  miro: { en: 'Miro Rehearsal System', zh: 'Miro 演练系统' },
  palifood: 'Pai Li Shi',
  sport: 'WasteFlow',
  momenta: 'Momenta AI Music',
  'miro-governance': 'Miro Governance',
  'food-health-model': 'Food Health Model',
  'tcm-systems': 'Formula Network',

  'smart-waste': { en: 'Portable Business Case', zh: '便携式业务手提箱' },
  'wafer-crusher': { en: 'Wafer Crusher', zh: '晶圆破碎机' },
  'ufei-precision-cabinet': 'Miro AI',
  'miro-hardware': { en: 'Miro Hardware', zh: 'Miro 硬件设备' },
  'offer-quest': 'Offer Quest',

  'tcm-kg': { en: 'TCM Knowledge Graph', zh: '中医药知识图谱' },
  cbs5502: 'Feel NLP',
  'xiaomi-cmf': { en: 'Bone-conduction Earphones', zh: '骨传导耳机' },
  'xiaomi-airdots-youth': { en: 'AirDots Youth Edition', zh: 'AirDots 青春版' },
  'heart-bracelet': { en: 'Xiaomi Smartwatch', zh: '小米手表' },
  'cat-turntable': { zh: '复合转盘猫玩具', en: 'Cat Turntable' },
  'cup-cup': { en: 'Drinking Aid', zh: '杯中杯饮水辅具' },
  'momenta-touch': 'Momenta Touch',
  'cross-ripple': { en: 'Cross-ripple', zh: '智能水疗穿戴辅具' },
  'opera-ruler': { en: 'Huaxi Cloud Board', zh: '川剧·画戏云形板' },
  'capstone-device': { en: 'Capstone Device', zh: 'Capstone 设备概念' },
};

const projectKinds = {
  ...Object.fromEntries(collection.map(p => [p.id, 'product'])),
  miro: 'digital',
  palifood: 'digital',

  'tcm-kg': 'research',
  'offer-quest': 'digital',
  sport: 'digital',
  momenta: 'digital',
  'momenta-touch': 'product',
  'miro-hardware': 'product',
  'cross-ripple': 'product',
  'cup-cup': 'product',
  'heart-bracelet': 'product',
  'opera-ruler': 'product',
  'capstone-device': 'product',
  'xiaomi-cmf': 'cmf',
  'cat-turntable': 'product',
  'smart-waste': 'product',
  'wafer-crusher': 'product',
  'horizontal-precision-storage': 'product',
  'vertical-precision-storage': 'product',
  'ufei-precision-cabinet': 'digital',
  'cmf-electronics': 'cmf',
  cbs5502: 'research',
  'miro-governance': 'research',
  'tcm-systems': 'research',

  'food-health-model': 'research',
};

const detailMobileSources = {
  cbs5502: {
    '/portfolio/cbs5502-evidence-board.png': '/portfolio/cbs5502-evidence-board-mobile.png',
  },
  'tcm-kg': {
    '/portfolio/tcm-full-process-board.png': '/portfolio/tcm-full-process-board-mobile.png',
  },
  'tcm-systems': {
    '/portfolio/tcm-full-process-board.png': '/portfolio/tcm-full-process-board-mobile.png',
  },
  'food-health-model': {
    '/portfolio/food-health-feedback-model-board.png': '/portfolio/food-health-feedback-model-board-mobile.png',
  },
  'capstone-device': {
    '/portfolio/capstone-device-views.png': '/portfolio/capstone-device-views-mobile.png',
  },
  'ufei-precision-cabinet': {
    '/portfolio/miro-new-cover.png': '/portfolio/miro-new-cover.png',
  },
};

const caseStudyOverrides = {
  miro: {
    label: { en: 'AI product case', zh: 'AI 产品案例' },
    headline: {
      en: 'Miro is framed as a rehearsal system: prepare, simulate, review, and improve across real cultural constraints.',
      zh: 'Miro 被组织成一个演练系统：准备、模拟、复盘，并在真实跨文化限制中持续改进。',
    },
    sections: [
      {
        title: { en: 'Communication Gap', zh: '沟通缺口' },
        body: {
          en: 'The product target is not literal translation. It focuses on timing, taboo phrasing, tone, and how users learn from repeated conversations.',
          zh: '项目目标不是字面翻译，而是处理节奏、禁忌表达、语气，以及用户如何在反复对话中学习。',
        },
      },
      {
        title: { en: 'Core Loop', zh: '核心闭环' },
        body: {
          en: 'The experience is built as a loop of scenario setup, AI role-play, transcript review, feedback, and next-session goals.',
          zh: '体验被拆成场景设置、AI 角色演练、文本复盘、反馈和下一轮目标的闭环。',
        },
      },
      {
        title: { en: 'Interface System', zh: '界面系统' },
        body: {
          en: 'Dashboard, review states, device-facing UI, and backend records are treated as one product surface rather than separate demos.',
          zh: 'Dashboard、复盘状态、设备界面和后端记录被当作同一个产品表面，而不是彼此独立的演示。',
        },
      },
      {
        title: { en: 'Evidence', zh: '结果证据' },
        body: {
          en: 'The case is supported by frontend, FastAPI, Supabase, deployment notes, schema, governance, and handoff documents.',
          zh: '案例由前端、FastAPI、Supabase、部署说明、Schema、治理和交付文档共同支撑。',
        },
      },
    ],
  },
  palifood: {
    label: { en: 'Mobile AI case', zh: '移动 AI 案例' },
    headline: {
      en: 'Pai Li Shi turns food recognition into a mobile loop that is fast, visual, and easy to repeat in daily life.',
      zh: '拍立食把食物识别变成一个快速、视觉化、可日常重复的移动端闭环。',
    },
    sections: [
      {
        title: { en: 'Capture Moment', zh: '拍摄时刻' },
        body: {
          en: 'The first interaction is designed around a low-friction camera action, not a data form.',
          zh: '第一步围绕低摩擦的拍摄动作设计，而不是让用户先填写数据表。',
        },
      },
      {
        title: { en: 'Feedback Rhythm', zh: '反馈节奏' },
        body: {
          en: 'Recognition results, health feedback, and recommendations are sequenced so the user gets an answer before deeper exploration.',
          zh: '识别结果、健康反馈和推荐按顺序出现，让用户先得到答案，再进入更深的信息。',
        },
      },
      {
        title: { en: 'Mobile Visual System', zh: '移动视觉系统' },
        body: {
          en: 'The prototype keeps compact controls, large food imagery, and short decision text for small screens.',
          zh: '原型保留紧凑控件、大面积食物图像和短决策文案，适配手机屏幕。',
        },
      },
      {
        title: { en: 'Validation', zh: '验证' },
        body: {
          en: 'The H5 evidence shows login, capture, stage feedback, and formal mobile UI states.',
          zh: 'H5 证据覆盖登录、拍摄、阶段反馈和正式移动端界面状态。',
        },
      },
    ],
  },

  sport: {
    label: { en: 'AI agent case', zh: 'AI 智能体案例' },
    displayTitle: { en: 'Design reuse agent loop', zh: '设计复用智能体闭环' },
    headline: {
      en: 'WasteFlow Reuse Agent turns scattered historical design archives into searchable, validated, reusable solutions for new industrial design briefs.',
      zh: 'WasteFlow Reuse Agent 把分散的历史设计档案变成可检索、可验证、可复用的方案，服务于新的工业设计需求。',
    },
    sections: [
      {
        title: { en: 'Manual Workflow', zh: '人工工作流' },
        body: {
          en: 'Site input, requirement sorting, Rhino modeling, and KeyShot rendering form the manual process that WasteFlow learns from.',
          zh: '现场输入、需求整理、Rhino 建模与 KeyShot 渲染构成人工流程，也是 WasteFlow 学习的对象。',
        },
      },
      {
        title: { en: 'Design Assets', zh: '设计资产' },
        body: {
          en: 'Client folders, versions, and renders are organized into metadata and searchable design assets.',
          zh: '客户文件夹、版本与渲染图被组织为元数据和可检索的设计资产。',
        },
      },
      {
        title: { en: 'Agent System', zh: '智能体系统' },
        body: {
          en: 'Parse, retrieve, validate, plan, and review: the agent loop turns a new brief into a reuse plan with human confirmation.',
          zh: '解析、检索、验证、规划与审核：智能体闭环把新需求变成可人工确认的复用方案。',
        },
      },
      {
        title: { en: 'Reuse Strategy', zh: '复用策略' },
        body: {
          en: 'Single-case and multi-case reuse combine validated canopies, fences, equipment, and layout assets into new proposals.',
          zh: '单案例与多案例复用把经过验证的顶棚、围栏、设备与布局资产组合成新方案。',
        },
      },
    ],
  },
  'smart-waste': {
    label: { en: 'Portable product case', zh: '便携式产品案例' },
    headline: {
      en: 'The portable business case is presented through carry, storage, and enclosure decisions that support work on the move.',
      zh: '便携式业务手提箱围绕携带、收纳与箱体结构展开，服务于移动中的工作场景。',
    },
    sections: [
      {
        title: { en: 'Business Context', zh: '业务场景' },
        body: {
          en: 'The object is framed as a working companion for people who need to carry tools, documents, and equipment between locations.',
          zh: '这个物件服务于需要在不同地点之间携带工具、文件与设备的移动工作者。',
        },
      },
      {
        title: { en: 'Carry Logic', zh: '携带逻辑' },
        body: {
          en: 'The exterior makes the carrying gesture legible, while the case silhouette keeps the product readable at a distance.',
          zh: '外部形态让携带动作清晰可见，同时让手提箱在远距离下仍保持明确的产品识别度。',
        },
      },
      {
        title: { en: 'Organization', zh: '内部组织' },
        body: {
          en: 'The ordered views show how the enclosure, compartments, and working contents form one portable system.',
          zh: '按顺序排列的视图说明箱体、分区与工作内容如何组成一个完整的便携式系统。',
        },
      },
      {
        title: { en: 'Product Story', zh: '产品叙事' },
        body: {
          en: 'The detail page keeps the original visual evidence in sequence, so the product reads as a complete work tool rather than a single image.',
          zh: '详情页按顺序保留原始视觉证据，让产品呈现为完整的工作工具，而不是一张孤立的效果图。',
        },
      },
    ],
  },
  'xiaomi-cmf': {
    label: { en: 'CMF production case', zh: 'CMF 量产案例' },
    headline: {
      en: 'The Xiaomi CMF page is a production-facing material story: color logic, finish details, engraving, and supplier communication.',
      zh: '小米 CMF 页面是面向量产的材料叙事：色彩逻辑、表面工艺、镭雕和供应链沟通。',
    },
    sections: [
      {
        title: { en: 'Color Rationale', zh: '色彩逻辑' },
        body: {
          en: 'The case starts from product positioning and turns color into a manufacturable decision, not just a mood board.',
          zh: '案例从产品定位出发，把色彩变成可量产决策，而不是单纯情绪板。',
        },
      },
      {
        title: { en: 'Material Detail', zh: '材料细节' },
        body: {
          en: 'Pantone, material, finish, and engraving evidence are presented as the core artifact.',
          zh: 'Pantone、材料、表面处理和镭雕证据是页面核心内容。',
        },
      },
      {
        title: { en: 'Production Communication', zh: '生产沟通' },
        body: {
          en: 'The page keeps the product image and technical panels readable so the case feels supplier-facing.',
          zh: '页面保留产品图和技术版面的可读性，让案例更像面向供应链的沟通。',
        },
      },
      {
        title: { en: 'Result', zh: '结果' },
        body: {
          en: 'The strongest value is launched-product evidence combined with formal CMF documentation.',
          zh: '最大价值在于上市产品证据与正式 CMF 文档同时存在。',
        },
      },
    ],
  },
};

caseStudyOverrides['ufei-precision-cabinet'] = {
  label: { en: 'AI product case', zh: 'AI 产品案例' },
  headline: {
    en: 'Miro is framed as a rehearsal system: prepare, simulate, review, and improve across real cultural constraints.',
    zh: 'Miro 被组织成一个演练系统：准备、模拟、复盘，并在真实跨文化限制中持续改进。',
  },
  sections: [
    {
      title: { en: 'Communication Gap', zh: '沟通缺口' },
      body: {
        en: 'The product target is not literal translation. It focuses on timing, taboo phrasing, tone, and how users learn from repeated conversations.',
        zh: '项目目标不是字面翻译，而是处理节奏、禁忌表达、语气，以及用户如何在反复对话中学习。',
      },
    },
    {
      title: { en: 'Core Loop', zh: '核心闭环' },
      body: {
        en: 'The experience is built as a loop of scenario setup, AI role-play, transcript review, feedback, and next-session goals.',
        zh: '体验被拆成场景设置、AI 角色演练、文本复盘、反馈和下一轮目标的闭环。',
      },
    },
    {
      title: { en: 'Interface System', zh: '界面系统' },
      body: {
        en: 'Dashboard, review states, device-facing UI, and backend records are treated as one product surface rather than separate demos.',
        zh: 'Dashboard、复盘状态、设备界面和后端记录被当作同一个产品表面，而不是彼此独立的演示。',
      },
    },
    {
      title: { en: 'Evidence', zh: '结果证据' },
      body: {
        en: 'The case is supported by frontend, FastAPI, Supabase, deployment notes, schema, governance, and handoff documents.',
        zh: '案例由前端、FastAPI、Supabase、部署说明、Schema、治理和交付文档共同支撑。',
      },
    },
  ],
};

caseStudyOverrides['tcm-kg'] = {
  label: { en: 'Knowledge system case', zh: '知识系统案例' },
  displayTitle: { en: 'Classical data as a readable network', zh: '把古籍资料变成可读网络' },
  headline: {
    en: 'TCM Knowledge Graph organizes classical texts, herbs, symptoms, and formula logic into an educational data interface.',
    zh: '中医药知识图谱把古籍文本、药材、症状与方剂逻辑组织成一个面向教育理解的数据界面。',
  },
  sections: [
    {
      title: { en: 'Source Scope', zh: '资料范围' },
      body: {
        en: 'The project begins from cultural and textual material, then narrows it into relationships that can be modeled and browsed.',
        zh: '项目从文化文本资料出发，把分散内容收束成可建模、可浏览的关系结构。',
      },
    },
    {
      title: { en: 'Graph Logic', zh: '图谱逻辑' },
      body: {
        en: 'Herbs, formulas, roles, and connections are treated as a system, so the viewer reads relationships instead of isolated facts.',
        zh: '药材、方剂、角色与连接被当作同一个系统处理，让观者阅读关系，而不是阅读孤立知识点。',
      },
    },
    {
      title: { en: 'Visual Evidence', zh: '视觉证据' },
      body: {
        en: 'The detail page prioritizes the full process board so the hierarchy, workflow, and graph result stay legible.',
        zh: '详情页优先展示完整流程板，让层级、流程与图谱结果保持清晰可读。',
      },
    },
    {
      title: { en: 'Boundary', zh: '表达边界' },
      body: {
        en: 'The case is framed as cultural-data visualization and learning evidence, not as medical advice.',
        zh: '这个案例被定位为文化数据可视化与学习证据，不被包装成医疗建议。',
      },
    },
  ],
};

caseStudyOverrides['offer-quest'] = {
  label: { en: 'Learning product case', zh: '学习产品案例' },
  displayTitle: { en: 'Career practice as a quest map', zh: '把求职练习做成任务地图' },
  headline: {
    en: 'Offer Quest turns interview preparation into a structured learning system with progress, review, and role-specific practice.',
    zh: 'Offer Quest 把面试准备组织成带有进度、复盘与岗位练习路径的结构化学习系统。',
  },
  sections: [
    {
      title: { en: 'Learning Pressure', zh: '学习压力' },
      body: {
        en: 'Job preparation is fragmented, so the product gives users a visible route instead of a loose checklist.',
        zh: '求职准备很容易碎片化，所以产品用可见路线替代松散清单。',
      },
    },
    {
      title: { en: 'Quest Structure', zh: '任务结构' },
      body: {
        en: 'Maps, tasks, review states, and dashboard feedback create a repeatable preparation rhythm.',
        zh: '地图、任务、复盘状态与仪表盘反馈共同形成可重复的准备节奏。',
      },
    },
    {
      title: { en: 'Interface Role', zh: '界面角色' },
      body: {
        en: 'The screens focus on orientation and momentum: what to do now, what changed, and what comes next.',
        zh: '界面重点放在方向感和推进感上：现在做什么、发生了什么变化、下一步是什么。',
      },
    },
    {
      title: { en: 'Portfolio Weight', zh: '作品权重' },
      body: {
        en: 'It stays as a secondary digital case, useful for showing system thinking without replacing the core portfolio works.',
        zh: '它作为次级数字产品案例保留，用来展示系统思维，但不替代核心作品入口。',
      },
    },
  ],
};

caseStudyOverrides.momenta = {
  label: { en: 'Music interaction case', zh: '音乐交互案例' },
  displayTitle: { en: 'Mood, signals, and AI music', zh: '情绪、信号与 AI 音乐' },
  headline: {
    en: 'Momenta frames an AI music product loop around context signals, prototype evidence, and generated output that can be tested and replayed.',
    zh: 'Momenta 围绕情境信号、原型证据与可测试、可回放的生成结果，呈现一个 AI 音乐产品闭环。',
  },
  sections: [
    {
      title: { en: 'Interaction Premise', zh: '交互前提' },
      body: {
        en: 'The case explores music as a responsive companion, where mood, composition, and sharing become the core product loop.',
        zh: '案例把音乐理解为可响应的陪伴体验，让情绪、生成与分享成为核心产品闭环。',
      },
    },
    {
      title: { en: 'Mobile Evidence', zh: '移动端证据' },
      body: {
        en: 'SwiftUI source assets support the mobile interaction story instead of relying only on speculative renders.',
        zh: 'SwiftUI 源资源支撑移动端交互叙述，而不是只依赖概念渲染。',
      },
    },
    {
      title: { en: 'Signal Layer', zh: '信号层' },
      body: {
        en: 'Local Keynote and prototype material connect interface behavior with context signals while keeping the case anchored in the software flow.',
        zh: '本地 Keynote 与原型资料把界面行为和情境信号连接起来，并让案例始终落在软件流程里。',
      },
    },
  ],
};

caseStudyOverrides['cross-ripple'] = {
  label: { en: 'Wearable product case', zh: '穿戴产品案例' },
  displayTitle: { en: 'Safety cues shaped into soft hardware', zh: '把安全提示做进柔性硬件' },
  headline: {
    en: 'Cross-ripple frames hydrotherapy assistance through trust, body support, tactile feedback, and source-preserving product evidence.',
    zh: 'Cross-ripple 以信任、身体支撑、触觉反馈与源图证据来组织水疗辅助产品叙述。',
  },
  sections: [
    {
      title: { en: 'Care Scenario', zh: '照护场景' },
      body: {
        en: 'The product starts from a therapy setting where patient trust, therapist control, and safe cues need to work together.',
        zh: '产品从水疗照护场景出发，需要同时处理被照护者信任、治疗师控制与安全提示。',
      },
    },
    {
      title: { en: 'Body Relationship', zh: '身体关系' },
      body: {
        en: 'Form decisions are tied to how the object sits on the body and communicates without adding pressure.',
        zh: '形态判断围绕物件如何贴合身体、如何提示而不增加压迫感展开。',
      },
    },
    {
      title: { en: 'Feedback Logic', zh: '反馈逻辑' },
      body: {
        en: 'Vibration and surface rhythm become part of the product language, not an added technical note.',
        zh: '振动与表面节奏被当作产品语言的一部分，而不是附加的技术说明。',
      },
    },
  ],
};

caseStudyOverrides['cup-cup'] = {
  label: { en: 'Assistive product case', zh: '辅助产品案例' },
  displayTitle: { en: 'Dignity inside a daily drinking action', zh: '把尊严放回日常饮水动作' },
  headline: {
    en: 'The Cup Cup reframes assisted drinking as a calmer physical interaction, with safety, grip, and everyday dignity as the design core.',
    zh: '杯中杯把辅助饮水重新定义为更平稳的身体交互，把安全、握持与日常尊严作为设计核心。',
  },
  sections: [
    {
      title: { en: 'Daily Friction', zh: '日常摩擦' },
      body: {
        en: 'The case looks at a small but repeated care action where spilling, posture, and embarrassment shape the experience.',
        zh: '案例关注一个小但高频的照护动作：洒漏、姿态与尴尬感共同影响体验。',
      },
    },
    {
      title: { en: 'Use Flow', zh: '使用流程' },
      body: {
        en: 'The product is explained through how it is held, tilted, filled, and assisted, rather than through a single beauty shot.',
        zh: '产品通过握持、倾倒、注水与辅助动作解释，而不是只展示单张效果图。',
      },
    },
    {
      title: { en: 'Form Judgment', zh: '形态判断' },
      body: {
        en: 'The form balances stability and intimacy, making the object feel like everyday tableware instead of medical equipment.',
        zh: '形态在稳定性与亲近感之间取平衡，让它更像日用器具，而不是医疗设备。',
      },
    },
    {
      title: { en: 'Delivery Signal', zh: '交付信号' },
      body: {
        en: 'Patent-applied and flow evidence show the project as a physical product decision, not only a concept sketch.',
        zh: '专利申请方向与流程证据说明它是实体产品判断，不只是概念草图。',
      },
    },
  ],
};

caseStudyOverrides['opera-ruler'] = {
  label: { en: 'Cultural learning toy', zh: '文化启蒙玩具' },
  displayTitle: { en: 'Sichuan Opera becomes a drawing language', zh: '把川剧转化为儿童绘画语言' },
  headline: {
    en: 'Huaxi turns Sichuan Opera mask colors, contours, and character symbolism into modular cloud-shaped rulers that children can trace, combine, and use to create animals.',
    zh: '画戏云形板把川剧脸谱的色彩、纹样与性格象征转译成模块化云形画尺，让孩子通过描摹与组合创造动物图形。',
  },
  sections: [
    {
      title: { en: 'Learning Through Play', zh: '游戏中的文化启蒙' },
      body: {
        en: 'Rather than explaining heritage from a distance, the project lets children encounter Sichuan Opera through a familiar drawing activity.',
        zh: '项目不从远距离讲解非遗，而是让儿童通过熟悉的绘画行为进入川剧文化。',
      },
    },
    {
      title: { en: 'Five-Color Mask System', zh: '五色脸谱系统' },
      body: {
        en: 'Red, black, yellow, blue, and white mask traditions become a system of character traits and animal associations children can recognize and remember.',
        zh: '红、黑、黄、蓝、白五种脸谱传统被整理为儿童可以识别和记忆的性格特征与动物联想系统。',
      },
    },
    {
      title: { en: 'Modular Drawing Interaction', zh: '模块化绘画交互' },
      body: {
        en: 'Each drawing board contains three rulers derived from mask contours. Children trace and recombine the curves to construct different animal forms.',
        zh: '每套云形板由三把源自脸谱纹样的画尺组成，儿童通过描摹和重新组合曲线构成不同动物图形。',
      },
    },
    {
      title: { en: 'Cultural Memory', zh: '文化记忆' },
      body: {
        en: 'Repeated drawing turns mask symbolism into an active memory, allowing traditional culture to be understood through making rather than observation alone.',
        zh: '重复绘画把脸谱象征转化为主动记忆，让传统文化通过动手创造被理解，而不只是被观看。',
      },
    },
  ],
};

caseStudyOverrides['capstone-device'] = {
  label: { en: 'AI hardware concept case', zh: 'AI 硬件概念案例' },
  displayTitle: { en: 'A device surface for guided rehearsal', zh: '面向引导演练的设备表面' },
  headline: {
    en: 'The Capstone device concept connects physical form, service narrative, and AI-guided rehearsal into one hardware-facing story.',
    zh: 'Capstone 设备概念把实体形态、服务叙事与 AI 引导演练连接成一个面向硬件的故事。',
  },
  sections: [
    {
      title: { en: 'Service Role', zh: '服务角色' },
      body: {
        en: 'The object is not treated as a standalone gadget; it is framed as an entry point into a guided workflow.',
        zh: '物件不被当作孤立硬件，而是被设定为进入引导流程的入口。',
      },
    },
    {
      title: { en: 'AI Relationship', zh: 'AI 关系' },
      body: {
        en: 'AI is positioned as guidance and feedback inside the workflow, not as decorative product wording.',
        zh: 'AI 被放在流程中的引导与反馈位置，而不是作为装饰性产品词。',
      },
    },
    {
      title: { en: 'Portfolio Boundary', zh: '作品边界' },
      body: {
        en: 'The current page keeps the concept conservative until stronger final renders or user-approved source images exist.',
        zh: '在更强的最终渲染或用户确认源图出现前，当前页面保持保守表达。',
      },
    },
  ],
};

caseStudyOverrides['cat-turntable'] = {
  label: { en: 'Mass product case', zh: '量产产品案例' },
  displayTitle: { en: 'Pet behavior turned into repeatable play', zh: '把宠物行为转成可重复玩法' },
  headline: {
    en: 'The composite turntable pet toy connects pet behavior, cost-down reuse, soft product character, and commercial delivery evidence.',
    zh: '复合转盘宠物玩具把宠物行为、降本复用、柔和产品角色与商业交付证据连接起来。',
  },
  sections: [
    {
      title: { en: 'Behavior Map', zh: '行为地图' },
      body: {
        en: 'The design starts from chase, pawing, hiding, and curiosity patterns rather than from a decorative toy shell.',
        zh: '设计从追逐、拍打、躲藏与好奇行为出发，而不是先做一个装饰性外壳。',
      },
    },
    {
      title: { en: 'Product Character', zh: '产品性格' },
      body: {
        en: 'The round pink form and vertical teaser create a soft domestic object that still invites active play.',
        zh: '圆润粉色形态与竖向互动部件让产品像柔和家居物，同时仍然能激发主动玩耍。',
      },
    },
    {
      title: { en: 'Commercial Logic', zh: '商业逻辑' },
      body: {
        en: 'Reuse and cost-down thinking are part of the case, showing how the design moves toward production.',
        zh: '复用与降本思路是案例的一部分，说明设计如何走向可生产状态。',
      },
    },
    {
      title: { en: 'Image Boundary', zh: '图像边界' },
      body: {
        en: 'Lifestyle imagery may improve scene realism, but the toy form, color, and structure stay locked to the source product.',
        zh: '生活方式图可以提升场景真实感，但玩具形态、颜色与结构必须锁定源产品。',
      },
    },
  ],
};

caseStudyOverrides['cmf-electronics'] = {
  label: { en: 'CMF archive case', zh: 'CMF 档案案例' },
  displayTitle: { en: 'Material decisions made readable', zh: '让材料决策变得可读' },
  headline: {
    en: 'The electronics CMF archive shows how color, surface, detail, and supplier-facing documentation support production communication.',
    zh: '电子产品 CMF 档案展示色彩、表面、细节与供应链文档如何支撑生产沟通。',
  },
  sections: [
    {
      title: { en: 'Archive Role', zh: '档案角色' },
      body: {
        en: 'This page is treated as support evidence for CMF judgment, not as a single hero product case.',
        zh: '这个页面被当作 CMF 判断的支撑证据，而不是单个主视觉产品案例。',
      },
    },
    {
      title: { en: 'Surface Reading', zh: '表面阅读' },
      body: {
        en: 'The images keep material panels, earbuds, and finish cues legible so viewers can compare decisions.',
        zh: '图片保留材料板、耳机与工艺线索的可读性，让观者能比较不同决策。',
      },
    },
    {
      title: { en: 'Supplier Context', zh: '供应链语境' },
      body: {
        en: 'The value is in communicating finish, material, and detail constraints clearly enough for production teams.',
        zh: '价值在于把工艺、材料与细节限制清楚传达给生产协作方。',
      },
    },
    {
      title: { en: 'Presentation Rule', zh: '呈现规则' },
      body: {
        en: 'The site keeps source panels intact and uses light contain layouts when cropping would destroy technical meaning.',
        zh: '网站保留源版面完整性，在强裁切会破坏技术含义时使用浅底 contain 展示。',
      },
    },
  ],
};

caseStudyOverrides.cbs5502 = {
  label: { en: 'NLP research case', zh: 'NLP 研究案例' },
  displayTitle: { en: 'Messy language data into reviewable evidence', zh: '把杂乱语料整理成可复核证据' },
  headline: {
    en: 'Feel Disambiguation NLP turns online text into a cleaned, annotated, and reviewable pipeline for studying verb meaning.',
    zh: 'Feel 词义消歧 NLP 把在线文本整理成可清洗、可标注、可复核的词义研究流程。',
  },
  sections: [
    {
      title: { en: 'Raw Material', zh: '原始材料' },
      body: {
        en: 'The project begins with noisy online language, where the same verb carries different meanings across context.',
        zh: '项目从噪声较高的在线语言材料开始，同一个 feel 在不同语境中承载不同含义。',
      },
    },
    {
      title: { en: 'Cleaning Pipeline', zh: '清洗流程' },
      body: {
        en: 'Cleaning, segmentation, filtering, and gold review make the dataset explainable before model or analysis claims.',
        zh: '清洗、切分、筛选与 gold review 让数据集先变得可解释，再进入模型或分析结论。',
      },
    },
    {
      title: { en: 'Evidence Board', zh: '证据板' },
      body: {
        en: 'The first image stays as a full evidence board because tables, counts, and process notes need to remain readable.',
        zh: '首图保留为完整证据板，因为表格、数量与流程备注都需要保持可读。',
      },
    },
    {
      title: { en: 'Research Boundary', zh: '研究边界' },
      body: {
        en: 'The case presents a reproducible data workflow rather than overstating a final linguistic conclusion.',
        zh: '案例呈现可复现的数据工作流，而不是夸大最终语言学结论。',
      },
    },
  ],
};

caseStudyOverrides['miro-governance'] = {
  label: { en: 'AI governance case', zh: 'AI 治理案例' },
  displayTitle: { en: 'Rules behind the rehearsal product', zh: '演练产品背后的规则层' },
  headline: {
    en: 'Miro AI Governance Notes expose the flow, schema, state, deployment, and data decisions that make the product accountable.',
    zh: 'Miro AI 治理文档展开流程、Schema、状态、部署与数据决策，让产品逻辑可追踪。',
  },
  sections: [
    {
      title: { en: 'System Map', zh: '系统地图' },
      body: {
        en: 'The governance layer explains what happens before, during, and after an AI-assisted rehearsal session.',
        zh: '治理层解释一次 AI 辅助演练在开始前、进行中与结束后分别发生什么。',
      },
    },
    {
      title: { en: 'State And Schema', zh: '状态与结构' },
      body: {
        en: 'Flow states and schema notes turn invisible backend logic into material that can be reviewed and handed off.',
        zh: '流程状态与 schema 说明把不可见的后端逻辑变成可复核、可交接的材料。',
      },
    },
    {
      title: { en: 'Risk Awareness', zh: '风险意识' },
      body: {
        en: 'The case positions AI output, user data, and deployment checks as part of product quality.',
        zh: '案例把 AI 输出、用户数据与部署检查都放进产品质量范围内。',
      },
    },
    {
      title: { en: 'Relationship To Miro', zh: '与 Miro 的关系' },
      body: {
        en: 'This page supports the main Miro product case by showing the architecture and governance work behind the interface.',
        zh: '这个页面支撑主 Miro 产品案例，展示界面背后的架构与治理工作。',
      },
    },
  ],
};

caseStudyOverrides['tcm-systems'] = {
  label: { en: 'Formula network case', zh: '方药网络案例' },
  displayTitle: { en: 'Historical formula relations as a system', zh: '把古籍方药关系系统化' },
  headline: {
    en: 'Classical Formula Network focuses on how ancient formulas, herb roles, and co-occurrence patterns can be explored as data.',
    zh: '古籍方剂网络关注古籍方剂、药材角色与共现模式如何被作为数据探索。',
  },
  sections: [
    {
      title: { en: 'Text To Relation', zh: '文本到关系' },
      body: {
        en: 'The project turns textual references into structured links so historical material can be compared visually.',
        zh: '项目把文本引用转成结构化连接，让历史材料可以被视觉化比较。',
      },
    },
    {
      title: { en: 'Role Hierarchy', zh: '角色层级' },
      body: {
        en: 'The Jun-Chen-Zuo-Shi structure gives the visualization a domain-specific logic instead of a generic graph shape.',
        zh: '君臣佐使结构让可视化拥有领域逻辑，而不是泛化的图谱形状。',
      },
    },
    {
      title: { en: 'Process Board', zh: '流程板' },
      body: {
        en: 'The full board is used because the method, graph, and result need to be read together.',
        zh: '页面使用完整流程板，因为方法、图谱与结果需要一起阅读。',
      },
    },
    {
      title: { en: 'Educational Frame', zh: '教育框架' },
      body: {
        en: 'The case is framed as knowledge exploration and cultural education, keeping claims within the evidence.',
        zh: '案例定位为知识探索与文化教育，所有表达都保持在证据范围内。',
      },
    },
  ],
};



caseStudyOverrides['food-health-model'] = {
  label: { en: 'Health feedback logic case', zh: '健康反馈逻辑案例' },
  displayTitle: { en: 'Capture, recognize, decide, repeat', zh: '拍摄、识别、决策、重复' },
  headline: {
    en: 'Food Health Feedback Model explains the logic behind Pai Li Shi: capture food, recognize ingredients, return feedback, and guide the next choice.',
    zh: '食物健康反馈模型解释拍立食背后的逻辑：拍摄食物、识别食材、返回反馈，并引导下一次选择。',
  },
  sections: [
    {
      title: { en: 'Recognition Loop', zh: '识别闭环' },
      body: {
        en: 'The model starts from the camera moment and follows how recognition becomes actionable feedback.',
        zh: '模型从拍摄瞬间开始，追踪识别结果如何变成可行动反馈。',
      },
    },
    {
      title: { en: 'Feedback Structure', zh: '反馈结构' },
      body: {
        en: 'Health advice, recommendations, and social expression are sequenced so the product does not stop at detection.',
        zh: '健康建议、推荐与社交表达被排成连续结构，让产品不止停留在识别。',
      },
    },
    {
      title: { en: 'Visual Standard', zh: '视觉标准' },
      body: {
        en: 'The page keeps the accepted Pai Li Shi green-toned phone presentation and avoids unrelated dark tech compositions.',
        zh: '页面保持已确认的拍立食浅绿色手机展示标准，避免无关的深色科技拼贴方向。',
      },
    },
    {
      title: { en: 'Relationship To Pai Li Shi', zh: '与拍立食的关系' },
      body: {
        en: 'This is the logic layer behind the mobile product, useful for explaining the system without duplicating the main case.',
        zh: '这是移动端产品背后的逻辑层，用来解释系统，而不是重复主案例。',
      },
    },
  ],
};

const pinnedStories = [
  {
    id: 'ai-product',
    label: { en: 'AI Product', zh: 'AI 产品' },
    title: {
      en: 'Turn rehearsal, capture, and feedback into one guided loop.',
      zh: '把演练、识别和反馈组织成一个连续闭环。',
    },
    body: {
      en: 'The strongest AI-facing work here is not a single model demo. It is a product rhythm: scenario setup, interaction, review, and next action.',
      zh: '这里最强的 AI 向能力不是单次模型演示，而是把场景设置、交互、复盘和下一步行动组织成产品节奏。',
    },
    image: '/portfolio/miro-detail-reference-dashboard.png',
    projects: ['miro', 'palifood', 'momenta'],
  },
  {
    id: 'industrial',
    label: { en: 'Industrial Design', zh: '工业设计' },
    title: {
      en: 'Physical products are framed through use context, structure, and evidence.',
      zh: '把实体产品放回使用场景、结构推导和证据链里。',
    },
    body: {
      en: 'Instead of treating hardware as a hero render, the portfolio explains how form, ergonomics, and equipment logic are built from constrained source material.',
      zh: '不是把硬件当成孤立效果图，而是说明形态、人机和设备逻辑如何从有限源图与真实约束里长出来。',
    },
    image: '/portfolio/smart-waste-panel-source.jpg',
    projects: ['cross-ripple', 'smart-waste', 'ufei-precision-cabinet'],
  },
  {
    id: 'cmf',
    label: { en: 'CMF / Production', zh: 'CMF / 量产' },
    title: {
      en: 'Color, material, and finish stay close to manufacturing reality.',
      zh: '颜色、材料和工艺始终贴着量产现实走。',
    },
    body: {
      en: 'This layer focuses on Pantone, finish, supplier communication, reuse logic, and how visual decisions survive production.',
      zh: '这一层关注 Pantone、表面工艺、供应链沟通、复用降本，以及视觉决策如何进入生产。',
    },
    image: '/portfolio/capstone-watch-wall-card.png',
    projects: ['xiaomi-cmf', 'cat-turntable', 'cmf-electronics'],
  },
  {
    id: 'systems',
    label: { en: 'System Design', zh: '系统设计' },
    title: {
      en: 'Research work is translated into navigable systems, not isolated charts.',
      zh: '研究被翻译成可导航系统，而不是孤立图表。',
    },
    body: {
      en: 'Maps, graphs, schemas, governance notes, and language pipelines are arranged as interfaces that can be read, compared, and handed off.',
      zh: '地图、图谱、Schema、治理说明和语言处理流程被组织成可以阅读、比较和交接的界面系统。',
    },
    image: '/portfolio/tcm-graph-clean.jpg',
    projects: ['momenta', 'tcm-kg', 'miro-governance'],
  },
];

const productShowcaseIds = ['wafer-crusher', 'smart-waste', 'horizontal-precision-storage', 'vertical-precision-storage', 'cross-ripple', 'xiaomi-cmf', 'cat-turntable', 'xiaomi-airdots-youth', 'heart-bracelet'];
const digitalCaseIds = ['sport', 'miro', 'palifood', 'momenta'];
const daimaWorkPanels = [
  {
    "id": "daima-industrial",
    "projectId": "wafer-crusher",
    "title": {
      "zh": "B 端设备",
      "en": "B2B Equipment"
    },
    "category": {
      "zh": "晶圆破碎机 / 业务手提箱 / 卧式与立式高精度柜",
      "en": "Wafer Crusher / Business Case / Precision Cabinets"
    },
    "image": "/portfolio/daima-work-cover-04.png"
  },
  {
    "id": "daima-cmf",
    "projectId": "xiaomi-cmf",
    "title": {
      "zh": "消费电子 CMF",
      "en": "Consumer Electronics CMF"
    },
    "category": {
      "zh": "耳机 / 手表",
      "en": "Headphones / Smartwatches"
    },
    "image": "/portfolio/daima-work-cover-01.png"
  },
  {
    "id": "daima-digital",
    "projectId": "miro",
    "title": {
      "zh": "AI 产品",
      "en": "AI Products"
    },
    "category": {
      "zh": "演练系统 / 移动应用 / 设计工具",
      "en": "Rehearsal systems / Mobile apps / Design tools"
    },
    "image": "/portfolio/daima-work-cover-02.png"
  },
  {
    "id": "daima-family",
    "projectId": "cat-turntable",
    "title": {
      "zh": "儿童与宠物",
      "en": "Kids & Pets"
    },
    "category": {
      "zh": "儿童餐具 / 宠物玩具",
      "en": "Tableware / Pet toys"
    },
    "image": "/portfolio/family-gold-cover.png"
  },
  {
    "id": "daima-concept",
    "projectId": "momenta-touch",
    "title": {
      "zh": "概念产品",
      "en": "Concept Products"
    },
    "category": {
      "zh": "智能硬件 / 穿戴辅具 / 饮水辅助",
      "en": "Smart hardware / Wearable aids / Drinking aids"
    },
    "image": "/portfolio/momenta-green-cover.png"
  }
];

const achievementCards = [
  {
    value: '151',
    label: { en: 'Works to date', zh: '历年作品' },
    note: { en: 'Across products, interfaces, and systems', zh: '涵盖产品、界面与系统设计' },
  },
  {
    value: '20+',
    label: { en: 'Clients', zh: '客户协作' },
    note: { en: 'Including Siemens, Midea, and Foxconn', zh: '包括西门子、美的、富士康等' },
  },
  {
    value: '12+',
    label: { en: 'Honors', zh: '奖项荣誉' },
    note: { en: 'Design awards, scholarships, and student honors', zh: '设计奖项、奖学金与荣誉称号' },
  },
  {
    value: String(daimaWorkPanels.length),
    label: { en: 'Categories', zh: '作品分类' },
    note: { en: 'B2B, CMF, AI, Kids & Pets, Concepts', zh: 'B 端设备、消费电子 CMF、AI 产品、儿童与宠物、概念产品' },
  },
];

const expansionCards = [
  {
    id: 'cat-turntable',
    projectId: 'cat-turntable',
    label: 'CatToy',
    image: '/portfolio/cat-toy-orbit-fast.webp',
    imageFit: 'cover',
  },
  {
    id: 'cup-cup',
    projectId: 'cup-cup',
    label: "Cup's Cup",
    image: '/portfolio/cup-cup-orbit-fast.webp',
    imageFit: 'cover',
  },
  {
    id: 'opera-ruler',
    projectId: 'opera-ruler',
    label: 'Huaxi Board',
    image: '/portfolio/sichuan-opera-huaxi-orbit-fast.webp',
    imageFit: 'cover',
  },
  {
    id: 'watsu',
    projectId: 'cross-ripple',
    label: 'Watsu',
    image: '/portfolio/watsu-orbit-fast.webp',
    imageFit: 'cover',
  },
  {
    id: 'miro-hardware',
    projectId: 'miro-hardware',
    label: 'Miro',
    image: '/portfolio/miro-hardware-orbit-fast.webp',
    imageFit: 'cover',
  },
  {
    id: 'momenta-touch',
    projectId: 'momenta-touch',
    label: 'Momenta',
    image: '/portfolio/momenta-orbit-fast.webp',
    imageFit: 'cover',
  },
];

const warmedImageSources = new Set();
const warmingImages = new Map();
let expansionImageBlobSources = null;
let expansionImageBlobSourcesPromise = null;

function getHomepageWarmupImages() {
  const productImages = getProjectsByIds(productShowcaseIds).map((project) => project.image);
  const digitalImages = getProjectsByIds(digitalCaseIds).map((project) => project.image);
  const wallImages = buildShowcaseRows()
    .flatMap((row) => row.map((project) => project.wallImage || project.image))
    .slice(0, 18);

  return [
    ...daimaWorkPanels.slice(1).map((panel) => panel.image),
    ...expansionCards.map((card) => card.image),
    ...productImages,
    ...digitalImages,
    ...wallImages,
  ].filter(Boolean);
}

function warmImageSource(src) {
  if (!src || warmedImageSources.has(src)) return;
  warmedImageSources.add(src);

  const image = new Image();
  const release = () => {
    window.setTimeout(() => warmingImages.delete(src), 30000);
  };

  warmingImages.set(src, image);
  image.onload = release;
  image.onerror = release;
  image.decoding = 'async';
  image.src = src;
}

function primeExpansionPreloadLinks() {
  if (typeof document === 'undefined') return;

  expansionCards.forEach((card) => {
    if (!card.image || document.head.querySelector(`link[data-expansion-preload="${card.id}"]`)) return;

    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = card.image;
    link.dataset.expansionPreload = card.id;
    document.head.appendChild(link);
  });
}

function warmExpansionImages() {
  primeExpansionPreloadLinks();
  expansionCards.forEach((card) => warmImageSource(card.image));
}

function loadExpansionImageBlobSources() {
  if (typeof window === 'undefined') return Promise.resolve({});
  if (expansionImageBlobSources) return Promise.resolve(expansionImageBlobSources);
  if (expansionImageBlobSourcesPromise) return expansionImageBlobSourcesPromise;

  expansionImageBlobSourcesPromise = Promise.all(
    expansionCards.map(async (card) => {
      const response = await fetch(card.image);
      if (!response.ok) throw new Error(`Failed to warm ${card.image}`);
      const blob = await response.blob();
      return [card.image, URL.createObjectURL(blob)];
    }),
  ).then((entries) => {
    expansionImageBlobSources = Object.fromEntries(entries);
    return expansionImageBlobSources;
  }).catch(() => ({}));

  return expansionImageBlobSourcesPromise;
}

function useHomepageImageWarmup(enabled) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return undefined;

    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType || '')) return undefined;

    let cancelled = false;
    const timers = [];
    let idleId = null;
    const sources = [...new Set(getHomepageWarmupImages())];

    const schedule = (callback, delay) => {
      const timer = window.setTimeout(() => {
        if (!cancelled) callback();
      }, delay);
      timers.push(timer);
    };

    const warmBatch = (startIndex = 0) => {
      if (cancelled || startIndex >= sources.length) return;
      sources.slice(startIndex, startIndex + 3).forEach(warmImageSource);
      schedule(() => warmBatch(startIndex + 3), 1100);
    };

    const startWarmup = () => {
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(() => warmBatch(), { timeout: 2500 });
        return;
      }
      schedule(() => warmBatch(), 1800);
    };

    schedule(() => {
      warmExpansionImages();
      loadExpansionImageBlobSources().catch(() => {});
    }, 650);

    if (document.readyState === 'complete') {
      schedule(startWarmup, 1800);
    } else {
      const onLoad = () => {
        schedule(startWarmup, 1800);
      };
      window.addEventListener('load', onLoad, { once: true });
      timers.push(() => window.removeEventListener('load', onLoad));
    }

    return () => {
      cancelled = true;
      timers.forEach((timer) => {
        if (typeof timer === 'function') {
          timer();
          return;
        }
        window.clearTimeout(timer);
      });
      if (idleId !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
    };
  }, [enabled]);
}

function getProjectsByIds(ids) {
  return ids.map((id) => projects.find((project) => project.id === id)).filter(Boolean);
}

function hasProjectDetailMedia(project) {
  return Boolean(project?.image || project?.gallery?.length);
}

const projectRouteSlugs = {
  momenta: 'momenta-software',
  'momenta-touch': 'momenta-hardware',
};

const projectIdsByRouteSlug = Object.fromEntries(
  Object.entries(projectRouteSlugs).map(([projectId, routeSlug]) => [routeSlug, projectId]),
);

function getProjectIdFromLocation() {
  if (typeof window === 'undefined') return null;
  const routeSlug = new URLSearchParams(window.location.search).get('project');
  const projectId = projectIdsByRouteSlug[routeSlug] || routeSlug;
  const project = projects.find((item) => item.id === projectId);
  return hasProjectDetailMedia(project) ? project.id : null;
}

function syncProjectLocation(projectId, { replace = false } = {}) {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (projectId) {
    url.searchParams.set('project', projectRouteSlugs[projectId] || projectId);
  } else {
    url.searchParams.delete('project');
  }
  const nextPath = `${url.pathname}${url.search}${url.hash}`;
  const method = replace ? 'replaceState' : 'pushState';
  window.history[method]({ ...window.history.state, project: projectId || null }, '', nextPath);
}

function getMotionState() {
  if (typeof window === 'undefined') {
    return { reduced: false, mobile: false, finePointer: false };
  }
  return {
    reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    mobile: window.matchMedia('(max-width: 820px)').matches,
    finePointer: window.matchMedia('(pointer: fine)').matches,
  };
}

function useMotionProfile() {
  const [state, setState] = useState(getMotionState);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(max-width: 820px)');
    const finePointer = window.matchMedia('(pointer: fine)');
    const sync = () => setState(getMotionState());

    sync();
    const subscriptions = [reduced, mobile, finePointer].map((query) => {
      if (query.addEventListener) {
        query.addEventListener('change', sync);
        return () => query.removeEventListener('change', sync);
      }
      query.addListener(sync);
      return () => query.removeListener(sync);
    });

    return () => {
      subscriptions.forEach((unsubscribe) => unsubscribe());
    };
  }, []);

  return state;
}

function useLenisScroll(enabled) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return undefined;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.05,
      wheelMultiplier: 1,
      anchors: true,
    });

    window.__portfolioLenis = lenis;
    const refreshScrollTrigger = () => ScrollTrigger.update();
    const tickLenis = (time) => lenis.raf(time * 1000);

    lenis.on('scroll', refreshScrollTrigger);
    gsap.ticker.add(tickLenis);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      lenis.off('scroll', refreshScrollTrigger);
      gsap.ticker.remove(tickLenis);
      lenis.destroy();
      if (window.__portfolioLenis === lenis) {
        delete window.__portfolioLenis;
      }
      ScrollTrigger.refresh();
    };
  }, [enabled]);
}

function useHomepageMotion(rootRef, { enabled, reduced, magneticEnabled }) {
  useLayoutEffect(() => {
    if (!enabled || !rootRef.current) return undefined;

    const magneticCleanup = [];
    const ctx = gsap.context(() => {
      gsap.set('.air-structure-stage', { autoAlpha: 0, scale: 1.02 });
      gsap.set('.air-hero-copy', { autoAlpha: 0, y: 18 });
      gsap.set('.achievement-card', { autoAlpha: 0, y: 26 });

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('.site-header', { y: -18, autoAlpha: 0, duration: 0.62 }, 0.18)
        .fromTo(
          '.air-letter',
          { x: -118, autoAlpha: 0, filter: 'blur(8px)' },
          { x: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.32, stagger: 0.34, immediateRender: false },
          0.16,
        )
        .to('.air-structure-stage', { autoAlpha: 1, scale: 1, duration: 1.18, ease: 'power2.out' }, 2.64)
        .to('.air-hero-copy', { autoAlpha: 1, y: 0, duration: 0.82, ease: 'power2.out' }, 2.92)
        .to('.achievement-card', { y: 0, autoAlpha: 1, duration: 0.72, stagger: 0.06 }, 3.2);

      if (reduced) intro.progress(1);
      if (!reduced) {
        const heroLetters = gsap.utils.toArray('.air-letter');
        const readBaseLetterRects = () => {
          const previousTransforms = heroLetters.map((letter) => ({
            x: gsap.getProperty(letter, 'x'),
            y: gsap.getProperty(letter, 'y'),
            scale: gsap.getProperty(letter, 'scale'),
          }));

          gsap.set(heroLetters, { x: 0, y: 0, scale: 1 });
          const rects = heroLetters.map((item) => item.getBoundingClientRect());

          heroLetters.forEach((letter, index) => {
            gsap.set(letter, previousTransforms[index]);
          });

          return rects;
        };

        const calculateCollectedLetterVars = () => {
          const sticky = document.querySelector('.air-hero-sticky');
          if (!sticky) return heroLetters.map(() => ({ x: 0, y: 0, scale: 1 }));

          const stickyRect = sticky.getBoundingClientRect();
          const letterRects = readBaseLetterRects();
          const viewportWidth = window.innerWidth || stickyRect.width;
          const scale = viewportWidth < 560 ? 0.64 : viewportWidth < 900 ? 0.46 : 0.3;
          const gap = viewportWidth < 560 ? 6 : viewportWidth < 900 ? 8 : 10;
          const targetTop =
            stickyRect.top +
            (viewportWidth < 560
              ? Math.min(Math.max(window.innerHeight * 0.78, 610), 690)
              : viewportWidth < 900
                ? Math.min(Math.max(window.innerHeight * 0.32, 260), 340)
                : Math.min(Math.max(window.innerHeight * 0.24, 210), 248));
          const scaledWidths = letterRects.map((item) => item.width * scale);
          const groupWidth = scaledWidths.reduce((sum, width) => sum + width, 0) + gap * (scaledWidths.length - 1);
          const groupLeft = stickyRect.left + (stickyRect.width - groupWidth) / 2;

          return heroLetters.map((letter, index) => {
            const rect = letterRects[index];
            const targetLeft =
              groupLeft + scaledWidths.slice(0, index).reduce((sum, width) => sum + width, 0) + gap * index;
            const targetCenterX = targetLeft + scaledWidths[index] / 2;
            const currentCenterX = rect.left + rect.width / 2;
            const targetCenterY = targetTop + (rect.height * scale) / 2;
            const currentCenterY = rect.top + rect.height / 2;
            return {
              x: targetCenterX - currentCenterX,
              y: targetCenterY - currentCenterY,
              scale,
            };
          });
        };
        let collectedLetterVars = calculateCollectedLetterVars();
        const getCollectedLetterVars = (index) => {
          return collectedLetterVars[index] || { x: 0, y: 0, scale: 1 };
        };

        const heroScroll = gsap.timeline({
          scrollTrigger: {
            trigger: '.air-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
            invalidateOnRefresh: true,
            onRefreshInit: () => {
              collectedLetterVars = calculateCollectedLetterVars();
            },
          },
        });

        heroScroll
          .to(
            heroLetters,
            {
              x: (index) => getCollectedLetterVars(index).x,
              y: (index) => getCollectedLetterVars(index).y,
              scale: (index) => getCollectedLetterVars(index).scale,
              autoAlpha: 1,
              duration: 0.24,
              ease: 'none',
            },
            0,
          )
          .to('.air-structure-stage', { yPercent: -5, scale: 1.01, autoAlpha: 0.92, ease: 'none' }, 0)
          .to('.air-hero-copy', { yPercent: -70, autoAlpha: 0, duration: 0.18, ease: 'none', overwrite: true }, 0);
      }

      if (magneticEnabled) {
        gsap.utils.toArray('[data-magnetic]').forEach((node) => {
          const element = node;
          const xTo = gsap.quickTo(element, 'x', { duration: 0.26, ease: 'power3.out' });
          const yTo = gsap.quickTo(element, 'y', { duration: 0.26, ease: 'power3.out' });
          const onMove = (event) => {
            const rect = element.getBoundingClientRect();
            const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1);
            const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1);
            xTo(Math.max(-7, Math.min(7, dx * 7)));
            yTo(Math.max(-7, Math.min(7, dy * 7)));
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };
          element.addEventListener('pointermove', onMove);
          element.addEventListener('pointerleave', onLeave);
          element.addEventListener('pointercancel', onLeave);
          magneticCleanup.push(() => {
            element.removeEventListener('pointermove', onMove);
            element.removeEventListener('pointerleave', onLeave);
            element.removeEventListener('pointercancel', onLeave);
          });
        });
      }
    }, rootRef);

    return () => {
      magneticCleanup.forEach((dispose) => dispose());
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [enabled, reduced, magneticEnabled, rootRef]);
}

function t(value, lang) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[lang] || value.en || '';
}

function getProjectKind(project) {
  return projectKinds[project.id] || (project.category === 'research' ? 'research' : project.category === 'production' ? 'cmf' : 'digital');
}

function getProjectShort(project, lang) {
  return t(projectShortCopy[project.id], lang) || t(project.summary, lang);
}

function getCaseStudy(project, lang) {
  const override = caseStudyOverrides[project.id];
  const kind = getProjectKind(project);
  if (override) {
    return {
      kind,
      label: t(override.label, lang),
      displayTitle: t(override.displayTitle, lang),
      headline: t(override.headline, lang),
      sections: override.sections.map((section) => ({
        title: t(section.title, lang),
        body: t(section.body, lang),
      })),
    };
  }
  return getFallbackCaseStudy(project, lang, kind);
}

function getFallbackCaseStudy(project, lang, kind) {
  const title = t(project.title, lang);
  const type = t(project.type, lang);
  const evidence = project.evidence?.[lang] || project.evidence?.en || [];

  if (kind === 'product') {
    return {
      kind,
      label: lang === 'zh' ? '产品设计案例' : 'Product case',
      headline:
        lang === 'zh'
          ? `${title} 用场景、结构和源图证据说明产品判断。`
          : `${title} explains product judgment through scenario, structure, and source-image evidence.`,
      sections: [
        {
          title: lang === 'zh' ? '场景痛点' : 'Scenario',
          body:
            lang === 'zh'
              ? `项目先确认 ${type} 的使用场景，再判断哪些动作、限制或情绪需要被产品承接。`
              : `The project first defines the ${type} scenario, then identifies which actions, constraints, or emotions the product must support.`,
        },
        {
          title: lang === 'zh' ? '结构推导' : 'Structure',
          body:
            lang === 'zh'
              ? '页面用草图、模型或源图组织结构关系，避免把产品只呈现为孤立效果图。'
              : 'Sketches, models, or source images are used to explain structural relationships instead of showing the product as an isolated render.',
        },
        {
          title: lang === 'zh' ? '价值证据' : 'Value Evidence',
          body: evidence.length ? evidence.join(lang === 'zh' ? '、' : ', ') : t(project.summary, lang),
        },
      ],
    };
  }

  if (kind === 'cmf') {
    return {
      kind,
      label: lang === 'zh' ? 'CMF / 量产案例' : 'CMF / production case',
      headline:
        lang === 'zh'
          ? `${title} 把材料、色彩、工艺和供应链沟通组织成可读证据。`
          : `${title} organizes material, color, finish, and supplier communication into readable evidence.`,
      sections: [
        {
          title: lang === 'zh' ? '定位' : 'Positioning',
          body:
            lang === 'zh'
              ? `先把 ${type} 的产品角色说清楚，再决定色彩和材质如何支撑体验。`
              : `The product role under ${type} is clarified before color and material decisions are made.`,
        },
        {
          title: lang === 'zh' ? 'CMF 证据' : 'CMF Evidence',
          body:
            lang === 'zh'
              ? '页面强调色板、材料、表面处理和工艺细节，而不是只放一张渲染图。'
              : 'The page emphasizes color chips, materials, finish details, and process evidence rather than a single render.',
        },
        {
          title: lang === 'zh' ? '结果' : 'Result',
          body: evidence.length ? evidence.join(lang === 'zh' ? '、' : ', ') : t(project.summary, lang),
        },
      ],
    };
  }

  if (kind === 'research') {
    return {
      kind,
      label: lang === 'zh' ? '研究 / 系统案例' : 'Research / systems case',
      headline:
        lang === 'zh'
          ? `${title} 把研究材料转译为可浏览、可解释的系统证据。`
          : `${title} translates research material into browsable and explainable system evidence.`,
      sections: [
        {
          title: lang === 'zh' ? '问题域' : 'Problem Domain',
          body:
            lang === 'zh'
              ? `项目先界定 ${type} 的问题域，再决定哪些数据关系需要被可视化。`
              : `The project defines the ${type} problem domain before deciding which data relationships need to be visualized.`,
        },
        {
          title: lang === 'zh' ? '方法' : 'Method',
          body:
            lang === 'zh'
              ? '通过清洗、建模、映射或图谱结构，把研究对象从材料变成界面。'
              : 'Cleaning, modeling, mapping, or graph structures turn research material into interface evidence.',
        },
        {
          title: lang === 'zh' ? '可视化结果' : 'Visualization Result',
          body: evidence.length ? evidence.join(lang === 'zh' ? '、' : ', ') : t(project.summary, lang),
        },
      ],
    };
  }

  return {
    kind,
    label: lang === 'zh' ? '数字产品案例' : 'Digital product case',
    headline:
      lang === 'zh'
        ? `${title} 把流程、界面和系统逻辑组织成一个可演示的产品体验。`
        : `${title} organizes flow, interface, and system logic into a demonstrable product experience.`,
    sections: [
      {
        title: lang === 'zh' ? '问题' : 'Problem',
        body:
          lang === 'zh'
            ? `项目从 ${type} 的使用情境出发，先定义用户为什么需要这个系统。`
            : `The project starts from the ${type} context and defines why the user needs the system.`,
      },
      {
        title: lang === 'zh' ? '核心流程' : 'Core Flow',
        body:
          lang === 'zh'
            ? '页面优先呈现入口、主任务、反馈和复盘，而不是堆叠静态界面。'
            : 'The page prioritizes entry, primary task, feedback, and review instead of stacking static screens.',
      },
      {
        title: lang === 'zh' ? '价值' : 'Value',
        body: evidence.length ? evidence.join(lang === 'zh' ? '、' : ', ') : t(project.summary, lang),
      },
    ],
  };
}

function ModuleIntro({ content, lang, className = '', variant = 'light' }) {
  const lines = content?.[lang] || content?.en || [];
  const variantClass = variant === 'dark' ? 'module-intro-dark' : '';

  return (
    <div className={`module-intro ${variantClass} ${className}`.trim()} aria-label={lines.join(' ')}>
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </div>
  );
}

function App() {
  const appRef = useRef(null);
  const [lang, setLang] = useState(() => {
    const query = new URLSearchParams(window.location.search);
    return query.get('lang') === 'zh' ? 'zh' : 'en';
  });
  const [selectedId, setSelectedId] = useState(getProjectIdFromLocation);
  const [pendingScrollTarget, setPendingScrollTarget] = useState(null);
  const [workMenuOpen, setWorkMenuOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('workMenu') === '1';
  });
  const [workMenuTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return new URLSearchParams(window.location.search).get('workMenuTheme') === 'light' ? 'light' : 'dark';
  });
  const selected = projects.find((project) => project.id === selectedId);
  const motion = useMotionProfile();
  const pinEnabled = !selected && !motion.reduced && !motion.mobile;

  const closeProject = useCallback(() => {
    setSelectedId(null);
    syncProjectLocation(null, { replace: true });
  }, []);

  useHomepageMotion(appRef, {
    enabled: !selected,
    reduced: motion.reduced,
    magneticEnabled: !motion.reduced && !motion.mobile && motion.finePointer,
  });
  useLenisScroll(!motion.reduced);
  useHomepageImageWarmup(!selected);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.body.classList.toggle('lang-zh', lang === 'zh');
  }, [lang]);

  useEffect(() => {
    const handlePopState = () => setSelectedId(getProjectIdFromLocation());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (selected) return undefined;
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 0);
    return () => window.clearTimeout(refreshTimer);
  }, [lang, selected]);

  useEffect(() => {
    let active = true;
    warmSupabaseConnection().then((status) => {
      if (!active) return;
      document.documentElement.dataset.supabase = status.ready ? 'connected' : status.reason;
    });
    return () => {
      active = false;
    };
  }, []);

  const scrollToPageSection = useCallback((targetId) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 68;
    const targetOffset = headerHeight + 12;
    const lenis = window.__portfolioLenis;
    const bounds = target.getBoundingClientRect();
    let distance = bounds.top - targetOffset;
    if (targetId === 'about') {
      const copyTop = target.querySelector('.about-profile-copy').getBoundingClientRect().top;
      // Reveal the lower edge while keeping the introduction below the fixed header.
      distance = Math.max(distance, Math.min(bounds.bottom - window.innerHeight, copyTop - targetOffset));
    }
    const top = Math.max(0, window.scrollY + distance);

    if (lenis?.scrollTo) {
      lenis.scrollTo(top, {
        immediate: motion.reduced,
        force: true,
      });
      return;
    }

    window.scrollTo({ top, behavior: motion.reduced ? 'auto' : 'smooth' });
  }, [motion.reduced]);

  useEffect(() => {
    if (selected || !pendingScrollTarget) return undefined;

    const timer = window.setTimeout(() => {
      scrollToPageSection(pendingScrollTarget);
      setPendingScrollTarget(null);
    }, 80);

    return () => window.clearTimeout(timer);
  }, [pendingScrollTarget, scrollToPageSection, selected]);

  const handleHeaderNavigate = useCallback((item) => {
    const targetId = item?.targetId;
    if (!targetId) return;

    if (targetId === 'work') {
      setWorkMenuOpen(true);
      return;
    }

    setWorkMenuOpen(false);

    if (selectedId) {
      setPendingScrollTarget(targetId);
      closeProject();
      return;
    }

    scrollToPageSection(targetId);
  }, [closeProject, scrollToPageSection, selectedId]);

  const openProject = (id) => {
    const targetProject = projects.find((project) => project.id === id);
    if (!hasProjectDetailMedia(targetProject)) return;

    setWorkMenuOpen(false);
    setSelectedId(id);
    syncProjectLocation(id);
    window.setTimeout(() => {
      const lenis = window.__portfolioLenis;
      if (lenis?.scrollTo) {
        lenis.scrollTo(0, { immediate: true, force: true });
        return;
      }
      window.scrollTo({ top: 0, behavior: motion.reduced ? 'auto' : 'smooth' });
    }, 0);
  };

  return (
    <div className="app-shell" ref={appRef}>
      <Header lang={lang} setLang={setLang} onNavigate={handleHeaderNavigate} />
      <WorkMegaMenu
        open={workMenuOpen}
        theme={workMenuTheme}
        lang={lang}
        onClose={() => setWorkMenuOpen(false)}
        onOpenProject={openProject}
      />
      {selected?.id === 'horizontal-precision-storage' ? (
        <CabinetStory project={selected} lang={lang} onBack={closeProject} backLabel={copy[lang].back}>
          <DetailShowcaseFooter lang={lang} onOpenProject={openProject} motionEnabled={!motion.reduced} />
        </CabinetStory>
      ) : selected ? (
        <ProjectDetail lang={lang} project={selected} onBack={closeProject} onOpenProject={openProject} motionEnabled={!motion.reduced} />
      ) : (
        <>
          <Hero lang={lang} />
          <AboutIntro lang={lang} />
          <AchievementCards lang={lang} />
          <DaimaWorksShowcase lang={lang} onOpenProject={openProject} motionEnabled={!motion.reduced} />
          <ProductShowcase3D lang={lang} onOpenProject={openProject} />
          <ModuleIntro content={moduleIntros.projectArchive} lang={lang} className="module-intro-archive" />
          <WorkSection lang={lang} onOpenProject={openProject} motionEnabled={!motion.reduced} />
          <About lang={lang} motionEnabled={!motion.reduced} onOpenProject={openProject} />
          <AirFooter lang={lang} />
        </>
      )}
      <AgentOrb lang={lang} onOpenProject={openProject} />
      <EmailCopyButton />
    </div>
  );
}

function GooeyNav({ items, initialActiveIndex = 0, onNavigate }) {
  const containerRef = useRef(null);
  const navRef = useRef(null);
  const filterRef = useRef(null);
  const textRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(initialActiveIndex);

  const noise = (amount = 1) => amount / 2 - Math.random() * amount;

  const getXY = (distance, pointIndex, totalPoints) => {
    const angle = ((360 + noise(8)) / totalPoints) * pointIndex * (Math.PI / 180);
    return [distance * Math.cos(angle), distance * Math.sin(angle)];
  };

  const updateEffectPosition = (element) => {
    if (!containerRef.current || !filterRef.current || !textRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const itemRect = element.getBoundingClientRect();
    const styles = {
      left: `${itemRect.x - containerRect.x}px`,
      top: `${itemRect.y - containerRect.y}px`,
      width: `${itemRect.width}px`,
      height: `${itemRect.height}px`,
    };
    Object.assign(filterRef.current.style, styles);
    Object.assign(textRef.current.style, styles);
    textRef.current.textContent = element.textContent;
  };

  const makeParticles = (element) => {
    const particleCount = 10;
    const particleDistances = [54, 8];
    const particleRadius = 70;
    const animationTime = 520;

    element.querySelectorAll('.particle').forEach((particle) => particle.remove());
    element.classList.remove('active');
    void element.offsetWidth;
    element.classList.add('active');

    for (let index = 0; index < particleCount; index += 1) {
      const start = getXY(particleDistances[0], particleCount - index, particleCount);
      const end = getXY(particleDistances[1] + noise(5), particleCount - index, particleCount);
      const time = animationTime + noise(180);
      const rotate = noise(particleRadius / 10) * 10;

      window.setTimeout(() => {
        const particle = document.createElement('span');
        const point = document.createElement('span');
        particle.className = 'particle';
        point.className = 'point';
        particle.style.setProperty('--start-x', `${start[0]}px`);
        particle.style.setProperty('--start-y', `${start[1]}px`);
        particle.style.setProperty('--end-x', `${end[0]}px`);
        particle.style.setProperty('--end-y', `${end[1]}px`);
        particle.style.setProperty('--time', `${time}ms`);
        particle.style.setProperty('--scale', `${1 + noise(0.18)}`);
        particle.style.setProperty('--rotate', `${rotate}deg`);
        particle.appendChild(point);
        element.appendChild(particle);
        window.setTimeout(() => particle.remove(), time);
      }, 24);
    }
  };

  const activateItem = (element, index) => {
    if (!element) return;
    setActiveIndex(index);
    updateEffectPosition(element);
    if (textRef.current) {
      textRef.current.classList.remove('active');
      void textRef.current.offsetWidth;
      textRef.current.classList.add('active');
    }
    if (filterRef.current) makeParticles(filterRef.current);
  };

  const handleItemNavigation = (event, item, index) => {
    activateItem(event.currentTarget.parentElement, index);

    if (!onNavigate) return;
    event.preventDefault();
    event.stopPropagation();
    event.nativeEvent?.stopImmediatePropagation?.();
    onNavigate(item, index, event);
  };

  useEffect(() => {
    const activeItem = navRef.current?.querySelectorAll('li')[activeIndex];
    if (activeItem) {
      updateEffectPosition(activeItem);
      textRef.current?.classList.add('active');
    }

    if (!containerRef.current || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => {
      const currentActiveItem = navRef.current?.querySelectorAll('li')[activeIndex];
      if (currentActiveItem) updateEffectPosition(currentActiveItem);
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [activeIndex, items]);

  return (
    <div className="gooey-nav-container" ref={containerRef}>
      <nav aria-label="Primary">
        <ul ref={navRef}>
          {items.map((item, index) => (
            <li key={item.href} className={activeIndex === index ? 'active' : ''}>
              <a
                href={item.href}
                onClick={(event) => handleItemNavigation(event, item, index)}
                onKeyDown={(event) => {
                  if (event.key === ' ') {
                    event.preventDefault();
                    activateItem(event.currentTarget.parentElement, index);
                    if (onNavigate) {
                      event.stopPropagation();
                      event.nativeEvent?.stopImmediatePropagation?.();
                      onNavigate(item, index, event);
                      return;
                    }
                    window.location.hash = item.href.replace('#', '');
                  }
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <span className="effect filter" ref={filterRef} aria-hidden="true" />
      <span className="effect text" ref={textRef} aria-hidden="true" />
    </div>
  );
}

function WorkMegaMenu({ open, theme, lang, onClose, onOpenProject }) {
  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, open]);

  const handleMenuClick = () => {
    onClose();
  };

  return (
    <div
      className={`work-mega-menu work-mega-menu--${theme}${open ? ' is-open' : ''}`}
      aria-hidden={!open}
      onClick={handleMenuClick}
    >
      <div className="work-mega-menu__panel" role="dialog" aria-modal="true" aria-label="Work index">
        <div className="work-mega-menu__grid">
          {workMenuCategories.map((category) => (
            <section className="work-mega-menu__column" key={category.id}>
              <h2>{t(category.title, lang)}</h2>
              <div className="work-mega-menu__items">
                {category.projectIds?.map((projectId) => {
                  const project = projects.find((item) => item.id === projectId);
                  if (!project || !hasProjectDetailMedia(project)) return null;
                  return (
                    <button
                      className="work-mega-menu__item"
                      type="button"
                      key={projectId}
                      onClick={(event) => {
                        event.stopPropagation();
                        onOpenProject(projectId);
                      }}
                    >
                      {t(workMenuProjectLabels[projectId] ?? project.title, lang)}
                    </button>
                  );
                })}
                {category.placeholders?.map((label, index) => (
                  <span className="work-mega-menu__item work-mega-menu__item--placeholder" key={`${category.id}-${index}`}>
                    {label}
                  </span>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function Header({ lang, setLang, onNavigate }) {
  const navItems = useMemo(() => [
    { label: copy[lang].work, href: '#work', targetId: 'work' },
    { label: copy[lang].about, href: '#about', targetId: 'about' },
  ], [lang]);

  return (
    <header className="site-header">
      <a className="brand-button" href="#top" aria-label="Portfolio home">
        <span className="brand-mark">YANG</span>
        <span>{copy[lang].brand}</span>
      </a>
      <nav className="header-actions">
        <GooeyNav key={lang} items={navItems} onNavigate={onNavigate} />
        <button className="language-toggle" data-magnetic type="button" onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}>
          <Languages size={15} />
          <span>{lang === 'en' ? '中文' : 'EN'}</span>
        </button>
      </nav>
    </header>
  );
}

const portraitHeroQuery = '(max-width: 820px) and (orientation: portrait), (pointer: coarse) and (orientation: portrait)';

function Hero({ lang }) {
  const [portrait, setPortrait] = useState(() => window.matchMedia(portraitHeroQuery).matches);

  useEffect(() => {
    const query = window.matchMedia(portraitHeroQuery);
    const sync = () => setPortrait(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  const heroTitle = copy[lang].heroTitle;
  return (
    <section id="top" className="hero-section air-hero">
      <div className="air-hero-sticky">
        <div className="air-letters" aria-hidden="true">
          <span className="air-letter air-letter-left air-letter-y">Y</span>
          <span className="air-letter air-letter-mid air-letter-a">A</span>
          <span className="air-letter air-letter-mid air-letter-n">N</span>
          <span className="air-letter air-letter-right air-letter-g">G</span>
        </div>
        <div className="air-structure-stage" aria-hidden="true">
          <div className="air-structure-slot">
            {Array.from({ length: 22 }).map((_, index) => (
              <span key={index} style={{ '--i': index }} />
            ))}
          </div>
          <video
            className="air-hero-video"
            src={portrait ? '/phone-diagonal.mp4' : '/hero-yang-diagonal-83bbdad1.mp4'}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        </div>
        <div className="air-hero-copy">
          <h1 className="air-hero-title" aria-label={heroTitle}>{heroTitle}</h1>
          <p className="air-hero-sub">{copy[lang].heroSub}</p>
        </div>
      </div>
    </section>
  );
}

function getAchievementValueParts(value) {
  const normalized = String(value);
  const match = normalized.match(/^([\d,.]+)(.*)$/);
  return {
    number: match ? Number(match[1].replace(/,/g, '')) : 0,
    suffix: match ? match[2] : '',
  };
}

function CountUp({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 1,
  className = '',
  startWhen = true,
  separator = '',
  onStart,
  onEnd,
}) {
  const ref = useRef(null);
  const completedRef = useRef(false);
  const motionValue = useMotionValue(direction === 'down' ? to : from);

  const damping = 20 + 40 * (1 / duration);
  const stiffness = 100 * (1 / duration);

  const springValue = useSpring(motionValue, {
    damping,
    stiffness,
  });

  const isInView = useInView(ref, { once: false, margin: '0px 0px -10% 0px' });

  const getDecimalPlaces = (num) => {
    const str = num.toString();

    if (str.includes('.')) {
      const decimals = str.split('.')[1];

      if (parseInt(decimals, 10) !== 0) {
        return decimals.length;
      }
    }

    return 0;
  };

  const maxDecimals = Math.max(getDecimalPlaces(from), getDecimalPlaces(to));

  const formatValue = useCallback(
    (latest) => {
      const hasDecimals = maxDecimals > 0;

      const options = {
        useGrouping: Boolean(separator),
        minimumFractionDigits: hasDecimals ? maxDecimals : 0,
        maximumFractionDigits: hasDecimals ? maxDecimals : 0,
      };

      const formattedNumber = Intl.NumberFormat('en-US', options).format(latest);

      return separator ? formattedNumber.replace(/,/g, separator) : formattedNumber;
    },
    [maxDecimals, separator],
  );

  useEffect(() => {
    if (ref.current) {
      ref.current.textContent = formatValue(direction === 'down' ? to : from);
    }
  }, [from, to, direction, formatValue]);

  useEffect(() => {
    if (!isInView || !startWhen) {
      completedRef.current = false;
      motionValue.set(direction === 'down' ? to : from);
      return undefined;
    }

    completedRef.current = false;
    if (typeof onStart === 'function') onStart();

    const timeoutId = window.setTimeout(() => {
      motionValue.set(direction === 'down' ? from : to);
    }, delay * 1000);

    const durationTimeoutId = window.setTimeout(() => {
      completedRef.current = true;
      if (ref.current) {
        ref.current.textContent = formatValue(direction === 'down' ? from : to);
      }
      if (typeof onEnd === 'function') onEnd();
    }, delay * 1000 + duration * 1000);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearTimeout(durationTimeoutId);
    };
  }, [isInView, startWhen, motionValue, direction, from, to, delay, onStart, onEnd, duration]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = completedRef.current ? formatValue(direction === 'down' ? from : to) : formatValue(latest);
      }
    });

    return () => unsubscribe();
  }, [springValue, formatValue, direction, from, to]);

  return <span className={className} ref={ref} />;
}

function AboutIntro({ lang }) {
  const introLines = copy[lang].aboutIntroLine;
  const signals = copy[lang].aboutIntroSignals;

  return (
    <section id="about" className="about-profile-section" aria-label={copy[lang].about}>
      <div className="about-profile-grid">
        <figure className="about-profile-portrait">
          <img src="/portfolio/yang-lin-portrait.webp" alt={lang === 'zh' ? '林杨肖像' : 'Yang Lin portrait'} loading="lazy" decoding="async" />
        </figure>
        <div className="about-profile-copy">
          <p className="about-profile-kicker">{copy[lang].aboutIntroKicker}</p>
          <h2>{lang === 'zh' ? '林杨' : 'Yang Lin'}</h2>
          <p className={`about-profile-line is-${lang}`}>
            {introLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <div className="about-profile-signals" aria-label={lang === 'zh' ? '设计信号' : 'Design signals'}>
            {signals.map((signal) => (
              <span key={signal}>{signal}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AchievementCards({ lang }) {
  return (
    <section id="about-metrics" className="achievement-section" aria-label={copy[lang].achievementLabel}>
      {achievementCards.map((card) => {
        const { number, suffix } = getAchievementValueParts(card.value);
        return (
          <article className="achievement-card" key={card.value}>
            <strong className="achievement-value" aria-label={card.value}>
              <CountUp from={0} to={number} separator="," direction="up" duration={1.3} className="count-up-text" delay={0} />
              {suffix ? <span className="achievement-suffix" aria-hidden="true">{suffix}</span> : null}
            </strong>
            <span className="achievement-label">{t(card.label, lang)}</span>
            <p>{t(card.note, lang)}</p>
          </article>
        );
      })}
    </section>
  );
}

function ProductShowcase3D({ lang, onOpenProject }) {
  const productProjects = useMemo(() => getProjectsByIds(productShowcaseIds).filter((project) => project.image), []);
  const count = productProjects.length;
  const initialPosition = 0;
  const [orbitPosition, setOrbitPosition] = useState(initialPosition);
  const [viewportWidth, setViewportWidth] = useState(() => (typeof window === 'undefined' ? 1440 : window.innerWidth));
  const positionRef = useRef(initialPosition);
  const targetRef = useRef(initialPosition);
  const frameRef = useRef(0);
  const dragRef = useRef({
    active: false,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    moved: false,
    velocity: 0,
    origin: initialPosition,
    itemWidth: 240,
    cleanup: null,
  });

  const wrapIndex = (value) => {
    if (!count) return 0;
    return ((value % count) + count) % count;
  };

  const clamp = (min, value, max) => Math.min(max, Math.max(min, value));

  const dragUnit = () => Math.max(170, Math.min(340, window.innerWidth * 0.16));

  const cardWidthFor = (offset) => {
    const compactLayout = viewportWidth <= 900;
    const centerWidth = compactLayout
      ? clamp(300, viewportWidth * 0.82, 620)
      : clamp(620, viewportWidth * 0.46, 940);
    const sideWidth = compactLayout
      ? clamp(170, viewportWidth * 0.42, 300)
      : clamp(250, viewportWidth * 0.17, 330);
    const progress = Math.min(1, Math.abs(offset));
    return centerWidth - (centerWidth - sideWidth) * progress;
  };

  const cleanupDragListeners = () => {
    if (dragRef.current.cleanup) {
      dragRef.current.cleanup();
      dragRef.current.cleanup = null;
    }
  };

  useEffect(() => {
    positionRef.current = initialPosition;
    targetRef.current = initialPosition;
    setOrbitPosition(initialPosition);
  }, [initialPosition]);

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const tick = () => {
      const ease = dragRef.current.active ? 0.42 : 0.115;
      const delta = targetRef.current - positionRef.current;
      if (Math.abs(delta) > 0.0008) {
        positionRef.current += delta * ease;
        setOrbitPosition(positionRef.current);
      } else if (positionRef.current !== targetRef.current) {
        positionRef.current = targetRef.current;
        setOrbitPosition(positionRef.current);
      }
      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  const updateDrag = (clientX) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const delta = clientX - drag.startX;
    const now = performance.now();
    const elapsed = Math.max(1, now - drag.lastTime);
    if (Math.abs(delta) > 6) drag.moved = true;
    drag.velocity = (clientX - drag.lastX) / elapsed;
    drag.lastX = clientX;
    drag.lastTime = now;
    targetRef.current = drag.origin - delta / drag.itemWidth;
  };

  const finishDrag = (clientX) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const delta = clientX - drag.startX;
    if (Math.abs(delta) > 6) drag.moved = true;
    const inertia = clamp(-4.2, (-drag.velocity * 360) / drag.itemWidth, 4.2);
    targetRef.current = Math.round(targetRef.current + (drag.moved ? inertia : 0));
    drag.active = false;
    cleanupDragListeners();
  };

  const startDrag = (event) => {
    if (!count) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    cleanupDragListeners();
    const now = performance.now();
    dragRef.current = {
      active: true,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: now,
      moved: false,
      velocity: 0,
      origin: positionRef.current,
      itemWidth: dragUnit(),
      cleanup: null,
    };
    targetRef.current = positionRef.current;

    const handleMove = (moveEvent) => {
      moveEvent.preventDefault();
      updateDrag(moveEvent.clientX);
    };
    const handleUp = (upEvent) => finishDrag(upEvent.clientX);
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp, { once: true });
    window.addEventListener('pointercancel', handleUp, { once: true });
    dragRef.current.cleanup = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  };

  useEffect(() => () => cleanupDragListeners(), []);

  return (
    <section
      id="product-showcase"
      className="product-orbit-section"
      aria-label={copy[lang].productShowcaseLabel}
    >
      <div
        className="product-orbit-stage"
        onPointerDown={startDrag}
      >
        {(count ? [-1, 0, 1] : []).map((slot) => {
          const centerVirtualIndex = Math.round(orbitPosition);
          const virtualIndex = centerVirtualIndex + slot;
          const project = productProjects[wrapIndex(virtualIndex)];
          const offset = virtualIndex - orbitPosition;
          const absOffset = Math.abs(offset);
          const isActive = absOffset < 0.5;
          const sideProgress = Math.min(1, absOffset);
          const sideDirection = offset < -0.015 ? -1 : offset > 0.015 ? 1 : 0;
          const clipInset = Number((sideProgress * 9).toFixed(3));
          const clipPath = sideDirection < 0
            ? `polygon(0 ${clipInset}%, 100% 0, 100% 100%, 0 ${100 - clipInset}%)`
            : sideDirection > 0
              ? `polygon(0 0, 100% ${clipInset}%, 100% ${100 - clipInset}%, 0 100%)`
              : 'polygon(0 0, 100% 0, 100% 100%, 0 100%)';
          const xPosition = offset * 43.4;
          const rotate = sideDirection * sideProgress * 8;
          const scale = 1;
          const depth = -24 * sideProgress;
          const sideClass = sideDirection < 0 ? ' is-side-left' : sideDirection > 0 ? ' is-side-right' : '';
          const width = `${cardWidthFor(offset)}px`;
          return (
            <button
              type="button"
              className={`product-orbit-card${isActive ? ' is-active' : ''}${sideClass}`}
              data-product-id={project.id}
              key={project.id}
              aria-label={lang === 'zh' ? `打开${t(project.title, lang)}项目` : `Open ${t(project.title, lang)} project`}
              style={{
                '--orbit-offset': offset,
                '--orbit-side-progress': sideProgress,
                zIndex: Math.round(30 - absOffset * 10),
                width,
                transformOrigin: offset < 0 ? 'right center' : offset > 0 ? 'left center' : 'center center',
                opacity: absOffset > 1.28 ? 0.72 : 1,
                clipPath,
                transform: `translate3d(calc(-50% + ${xPosition}vw), -50%, ${depth}px) rotateY(${rotate}deg) scale(${scale})`,
              }}
              onClick={() => {
                if (dragRef.current.moved) return;
                if (Math.abs(offset) < 0.35) {
                  onOpenProject(project.id);
                  return;
                }
                targetRef.current += offset;
              }}
            >
              <img src={project.image} alt="" draggable="false" loading="lazy" />
            </button>
          );
        })}
      </div>
    </section>
  );
}

function DaimaWorksShowcase({ lang, onOpenProject, motionEnabled }) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !motionEnabled) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.daima-work-panel').forEach((panel) => {
        const mediaLayer = panel.querySelector('.daima-work-panel__media-layer');
        const titleWindow = panel.querySelector('.daima-work-panel__title-window');
        const categoryWrap = panel.querySelector('.daima-work-panel__category-wrap');

        if (mediaLayer) {
          gsap.fromTo(
            mediaLayer,
            { y: -160 },
            {
              y: 160,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }

        if (titleWindow) {
          gsap.fromTo(
            titleWindow,
            { y: 320 },
            {
              y: -160,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }

        if (categoryWrap) {
          gsap.fromTo(
            categoryWrap,
            { y: 390 },
            {
              y: -150,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }
      });

      ScrollTrigger.create({
        trigger: section,
        start: 'top 45%',
        end: 'bottom 20%',
        onEnter: () => document.body.classList.add('is-daima-active'),
        onEnterBack: () => document.body.classList.add('is-daima-active'),
        onLeave: () => document.body.classList.remove('is-daima-active'),
        onLeaveBack: () => document.body.classList.remove('is-daima-active'),
      });
    }, sectionRef);

    return () => {
      document.body.classList.remove('is-daima-active');
      ctx.revert();
    };
  }, [motionEnabled]);

  return (
    <section className="daima-works-showcase" ref={sectionRef} aria-label={lang === 'zh' ? '精选数字作品' : 'Selected digital works'}>
      {daimaWorkPanels.map((panel, index) => {
        const title = t(panel.title, lang);
        const category = t(panel.category, lang);

        return (
          <button
            className="daima-work-panel"
            type="button"
            key={panel.id}
            onClick={() => onOpenProject(panel.projectId)}
            aria-label={lang === 'zh' ? `打开 ${title}` : `Open ${title}`}
          >
            <span className="daima-work-panel__sticky">
              <span className="daima-work-panel__frame">
                <span className="daima-work-panel__media-crop" aria-hidden="true">
                  <span className="daima-work-panel__media-layer">
                    <img className="daima-work-panel__image" src={panel.image} alt="" loading={index === 0 ? 'eager' : 'lazy'} />
                  </span>
                </span>
                <span className="daima-work-panel__content">
                  <span className="daima-work-panel__title-window">
                    <span className="daima-work-panel__title-track">
                      <span className="daima-work-panel__title-line">{title}</span>
                      <span className="daima-work-panel__title-line" aria-hidden="true">
                        {title}
                      </span>
                    </span>
                  </span>
                  <span className="daima-work-panel__category-wrap">
                    <span className="daima-work-panel__category">{category}</span>
                  </span>
                </span>
              </span>
            </span>
          </button>
        );
      })}
    </section>
  );
}

function DigitalCaseScroller({ lang, onOpenProject, motionEnabled }) {
  const sectionRef = useRef(null);
  const activeRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const cases = useMemo(() => getProjectsByIds(digitalCaseIds).filter((project) => project.image), []);

  useLayoutEffect(() => {
    if (!sectionRef.current || !motionEnabled || !cases.length) return undefined;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top+=68',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        const nextIndex = Math.min(cases.length - 1, Math.floor(self.progress * cases.length));
        if (nextIndex === activeRef.current) return;
        activeRef.current = nextIndex;
        setActiveIndex(nextIndex);
      },
    });

    return () => trigger.kill();
  }, [cases.length, motionEnabled]);

  if (!cases.length) return null;

  return (
    <section className={`digital-scroll-section${motionEnabled ? '' : ' is-static'}`} ref={sectionRef} style={{ '--case-count': cases.length }}>
      <div className="air-section-kicker">{copy[lang].digitalCaseLabel}</div>
      <div className="digital-scroll-layout">
        <div className="digital-scroll-media">
          {cases.map((project, index) => (
            <figure className={index === activeIndex ? 'is-active' : ''} key={project.id}>
              <img src={project.image} alt="" loading="lazy" />
            </figure>
          ))}
        </div>
        <div
          className={`digital-scroll-copy ${lang === 'en' ? 'is-en' : 'is-zh'}`}
          style={{ '--case-progress': `${((activeIndex + 1) / cases.length) * 100}%` }}
        >
          <div className="digital-scroll-progress" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="digital-scroll-index">
            <span className="digital-scroll-number">{activeIndex + 1}</span>
            <span className="digital-scroll-total">/ {cases.length}</span>
          </div>
          <h2>{t(cases[activeIndex].title, lang)}</h2>
          <p>{getProjectShort(cases[activeIndex], lang)}</p>
          <button data-magnetic type="button" onClick={() => onOpenProject(cases[activeIndex].id)}>
            {lang === 'zh' ? '查看项目' : 'View case'}
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

function getShowcaseGroup(project) {
  return project?.wallGroup || project?.id;
}

function isSameShowcaseGroup(a, b) {
  return Boolean(a && b && getShowcaseGroup(a) === getShowcaseGroup(b));
}

function hasShowcaseGroupAdjacency(rowProjects) {
  return rowProjects.some((project, index) => isSameShowcaseGroup(project, rowProjects[(index + 1) % rowProjects.length]));
}

function separateShowcaseRow(rowProjects) {
  if (rowProjects.length < 3) return rowProjects;

  const pending = [...rowProjects];
  const arranged = [];

  while (pending.length) {
    const pickIndex = pending.findIndex((project) => {
      const previous = arranged[arranged.length - 1];
      const closesLoop = pending.length === 1 ? arranged[0] : null;
      return !isSameShowcaseGroup(previous, project) && !isSameShowcaseGroup(project, closesLoop);
    });
    const safeIndex = pickIndex >= 0 ? pickIndex : 0;
    arranged.push(...pending.splice(safeIndex, 1));
  }

  for (let pass = 0; pass < arranged.length * arranged.length; pass += 1) {
    const problemIndex = arranged.findIndex((project, index) => isSameShowcaseGroup(project, arranged[(index + 1) % arranged.length]));
    if (problemIndex < 0) break;
    const nextIndex = (problemIndex + 1) % arranged.length;
    const swapIndex = arranged.findIndex((_, index) => {
      if (index === problemIndex || index === nextIndex) return false;
      const candidate = [...arranged];
      [candidate[index], candidate[nextIndex]] = [candidate[nextIndex], candidate[index]];
      return !hasShowcaseGroupAdjacency(candidate);
    });
    if (swapIndex < 0) {
      break;
    }
    [arranged[swapIndex], arranged[nextIndex]] = [arranged[nextIndex], arranged[swapIndex]];
  }

  return arranged;
}

function getUniqueShowcaseProjects(projectList) {
  const seenGroups = new Set();
  return projectList.filter((project) => {
    const group = getShowcaseGroup(project);
    if (seenGroups.has(group)) return false;
    seenGroups.add(group);
    return true;
  });
}

function rotateShowcaseProjects(projectList, offset) {
  if (!projectList.length) return projectList;
  const safeOffset = ((offset % projectList.length) + projectList.length) % projectList.length;
  return [...projectList.slice(safeOffset), ...projectList.slice(0, safeOffset)];
}

function buildShowcaseRows() {
  const catalog = new Set(workMenuCategories.flatMap(group => group.projectIds));
  const showcaseProjects = projects.filter(project => project.image && catalog.has(project.id));
  const rowCount = 3;
  const rowOffset = Math.max(1, Math.floor(showcaseProjects.length / rowCount));
  return Array.from({ length: rowCount }, (_, index) => (
    separateShowcaseRow(rotateShowcaseProjects(showcaseProjects, index * rowOffset))
  ));
}

function WorkSection({ lang, onOpenProject, motionEnabled }) {
  const rows = useMemo(() => buildShowcaseRows(), []);

  return (
    <main id="work" className="showcase-section air-wall-section" aria-label={lang === 'zh' ? '作品展示' : 'Work showcase'}>
      <div className="showcase-stack">
        {rows.map((rowProjects, index) => (
          <ShowcaseRow
            key={`showcase-row-${index}`}
            rowProjects={rowProjects}
            rowIndex={index}
            lang={lang}
            motionEnabled={motionEnabled}
            direction={index === 1 ? 'right' : 'left'}
            onOpenProject={onOpenProject}
          />
        ))}
      </div>
    </main>
  );
}

function DetailShowcaseFooter({ lang, onOpenProject, motionEnabled }) {
  const rows = useMemo(() => buildShowcaseRows(), []);

  return (
    <section className="showcase-section air-wall-section detail-showcase-section" aria-label="Work showcase">
      <div className="showcase-stack">
        {rows.map((rowProjects, index) => (
          <ShowcaseRow
            key={`detail-showcase-row-${index}`}
            rowProjects={rowProjects}
            rowIndex={index}
            lang={lang}
            motionEnabled={motionEnabled}
            direction={index === 1 ? 'right' : 'left'}
            onOpenProject={onOpenProject}
          />
        ))}
      </div>
    </section>
  );
}

function ShowcaseRow({ rowProjects, rowIndex, lang, direction, onOpenProject, motionEnabled }) {
  const rowRef = useRef(null);
  const timelineRef = useRef(null);
  const dragRef = useRef({
    active: false,
    moved: false,
    clickBlocked: false,
    pointerId: null,
    startX: 0,
    lastX: 0,
    x: 0,
    distance: 0,
    downProjectId: null,
    resetTimer: null,
  });

  const wrapTrackX = (value, distance) => {
    if (!distance) return 0;
    let next = value;
    while (next < -distance) next += distance;
    while (next > 0) next -= distance;
    return next;
  };

  const progressFromX = (x, distance) => {
    if (!distance) return 0;
    const normalized = direction === 'left' ? -x / distance : (x + distance) / distance;
    return Math.max(0, Math.min(1, normalized));
  };

  useLayoutEffect(() => {
    const track = rowRef.current;
    const row = track?.parentElement;
    if (!row || !track) return undefined;

    const setup = () => {
      timelineRef.current?.kill();
      if (!motionEnabled) {
        gsap.set(track, { x: 0 });
        return;
      }
      const distance = track.scrollWidth / 2;
      dragRef.current.distance = distance;
      gsap.set(track, { x: direction === 'left' ? 0 : -distance });
      timelineRef.current = gsap.to(track, {
        x: direction === 'left' ? -distance : 0,
        duration: Math.max(38, rowProjects.length * 7),
        ease: 'none',
        repeat: -1,
      });
    };

    setup();
    window.addEventListener('resize', setup);

    return () => {
      window.removeEventListener('resize', setup);
      if (dragRef.current.resetTimer) window.clearTimeout(dragRef.current.resetTimer);
      timelineRef.current?.kill();
    };
  }, [direction, motionEnabled, rowProjects.length]);

  const startDrag = (event) => {
    if (!motionEnabled || event.pointerType === 'touch') return;
    const track = rowRef.current;
    if (!track) return;
    const distance = dragRef.current.distance || track.scrollWidth / 2;
    if (!distance) return;
    if (dragRef.current.resetTimer) window.clearTimeout(dragRef.current.resetTimer);
    timelineRef.current?.pause();
    dragRef.current = {
      ...dragRef.current,
      active: true,
      moved: false,
      clickBlocked: false,
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      x: Number(gsap.getProperty(track, 'x')) || 0,
      distance,
      downProjectId: event.target.closest?.('.showcase-card')?.dataset.projectId || null,
    };
    track.setPointerCapture?.(event.pointerId);
  };

  const moveDrag = (event) => {
    const track = rowRef.current;
    const drag = dragRef.current;
    if (!track || !drag.active || drag.pointerId !== event.pointerId) return;
    const delta = event.clientX - drag.lastX;
    const total = event.clientX - drag.startX;
    if (Math.abs(total) > 8) {
      drag.moved = true;
      track.classList.add('is-dragging');
      event.preventDefault();
    }
    drag.x = wrapTrackX(drag.x + delta, drag.distance);
    drag.lastX = event.clientX;
    const progress = progressFromX(drag.x, drag.distance);
    timelineRef.current?.progress(progress).pause();
    gsap.set(track, { x: drag.x });
  };

  const endDrag = (event) => {
    const track = rowRef.current;
    const drag = dragRef.current;
    if (!track || !drag.active || drag.pointerId !== event.pointerId) return;
    if (track.hasPointerCapture?.(event.pointerId)) track.releasePointerCapture(event.pointerId);
    track.classList.remove('is-dragging');
    const shouldOpen = Boolean(!drag.moved && drag.downProjectId);
    drag.active = false;
    drag.clickBlocked = drag.moved || shouldOpen;
    timelineRef.current?.resume();
    if (shouldOpen) {
      onOpenProject(drag.downProjectId);
    }
    if (drag.clickBlocked) {
      drag.resetTimer = window.setTimeout(() => {
        dragRef.current.clickBlocked = false;
        dragRef.current.moved = false;
        dragRef.current.downProjectId = null;
      }, 120);
    }
  };

  const openShowcaseProject = (projectId) => {
    const drag = dragRef.current;
    if (drag.clickBlocked || drag.moved) return;
    onOpenProject(projectId);
  };

  return (
    <section className={`showcase-row showcase-row-${rowIndex + 1}`}>
      <div
        className="showcase-track"
        ref={rowRef}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {[0, 1].map((cloneIndex) => (
          <div className="showcase-group" key={`clone-${rowIndex}-${cloneIndex}`} aria-hidden={cloneIndex === 1 ? 'true' : undefined}>
            {rowProjects.map((project) => {
              const cardImage = project.wallImage || project.image;
              const cardFit = project.wallImageFit || project.imageFit;
              return (
                <button
                  key={`${project.id}-${cloneIndex}`}
                  type="button"
                  data-project-id={project.id}
                  className={`showcase-card${cardFit === 'contain' ? ' showcase-card-contain' : ''}`}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    openShowcaseProject(project.id);
                  }}
                  aria-label={t(project.title, lang)}
                  tabIndex={cloneIndex === 1 ? -1 : 0}
                >
                  <span className="showcase-card-inner">
                    <span className="showcase-card-face showcase-card-front">
                      <img src={cardImage} alt="" draggable="false" loading="lazy" />
                    </span>
                    <span className="showcase-card-face showcase-card-back">
                      <strong>{t(project.title, lang)}</strong>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

function AirFooter({ lang }) {
  return (
    <footer className="air-footer">
      <div className="air-footer-letters" aria-hidden="true">
        <span>Y</span>
        <span>A</span>
        <span>N</span>
        <span>G</span>
      </div>
      <small>{copy[lang].footerNote}</small>
      <small>© 2026</small>
      <a
        className="air-footer-icp"
        href="https://beian.miit.gov.cn/"
        target="_blank"
        rel="noreferrer"
      >
        粤ICP备2026141255号-1
      </a>
    </footer>
  );
}

function WorkCategory({ lang, category, projects: categoryProjects, onOpenProject }) {
  const rowRef = useRef(null);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    moved: false,
    velocity: 0,
  });
  const momentumRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const loopedProjects = useMemo(() => [...categoryProjects, ...categoryProjects, ...categoryProjects], [categoryProjects]);

  const cancelMomentum = () => {
    if (momentumRef.current) cancelAnimationFrame(momentumRef.current);
    momentumRef.current = null;
  };

  const getRailMetrics = (row = rowRef.current) => {
    const card = row?.querySelector('.project-card');
    if (!row || !card || !categoryProjects.length) return null;
    const styles = window.getComputedStyle(row);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || '0') || 0;
    const step = card.getBoundingClientRect().width + gap;
    return { step, sequenceWidth: step * categoryProjects.length };
  };

  const loopScroll = (row = rowRef.current) => {
    if (!row || categoryProjects.length < 2) return;
    const metrics = getRailMetrics(row);
    if (!metrics?.sequenceWidth) return;
    while (row.scrollLeft < metrics.sequenceWidth * 0.4) row.scrollLeft += metrics.sequenceWidth;
    while (row.scrollLeft > metrics.sequenceWidth * 1.6) row.scrollLeft -= metrics.sequenceWidth;
  };

  const syncActive = (row = rowRef.current) => {
    if (!row || !categoryProjects.length) return;
    const metrics = getRailMetrics(row);
    if (!metrics?.sequenceWidth) return;
    const normalized =
      ((row.scrollLeft - metrics.sequenceWidth) % metrics.sequenceWidth + metrics.sequenceWidth) %
      metrics.sequenceWidth;
    setActiveIndex(Math.round(normalized / metrics.step) % categoryProjects.length);
  };

  useEffect(() => {
    const row = rowRef.current;
    if (!row || categoryProjects.length < 2) return undefined;
    const frame = requestAnimationFrame(() => {
      const metrics = getRailMetrics(row);
      row.scrollTo({ left: metrics?.sequenceWidth || row.scrollWidth / 3, behavior: 'auto' });
      syncActive();
    });
    return () => {
      cancelAnimationFrame(frame);
      cancelMomentum();
    };
  }, [categoryProjects.length]);

  const scrollByCard = (direction) => {
    const row = rowRef.current;
    if (!row) return;
    const metrics = getRailMetrics(row);
    if (!metrics) return;
    cancelMomentum();
    row.scrollBy({ left: direction * metrics.step, behavior: 'smooth' });
    window.setTimeout(() => {
      loopScroll(row);
      syncActive(row);
    }, 280);
  };

  const glide = (initialVelocity) => {
    const row = rowRef.current;
    if (!row) return;
    let velocity = Math.max(-2.4, Math.min(2.4, initialVelocity));
    let lastTime = performance.now();
    const tick = (time) => {
      const deltaTime = Math.min(32, time - lastTime);
      lastTime = time;
      row.scrollLeft += velocity * deltaTime;
      loopScroll(row);
      syncActive(row);
      velocity *= Math.pow(0.93, deltaTime / 16);
      if (Math.abs(velocity) > 0.025) {
        momentumRef.current = requestAnimationFrame(tick);
      } else {
        momentumRef.current = null;
      }
    };
    momentumRef.current = requestAnimationFrame(tick);
  };

  const startDrag = (event) => {
    const row = rowRef.current;
    if (!row) return;
    cancelMomentum();
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: performance.now(),
      moved: false,
      velocity: 0,
    };
  };

  const moveDrag = (event) => {
    const row = rowRef.current;
    if (!row || !dragRef.current.active) return;
    const now = performance.now();
    const deltaFromStart = event.clientX - dragRef.current.startX;
    const deltaFromLast = event.clientX - dragRef.current.lastX;
    if (Math.abs(deltaFromStart) > 5) {
      if (!dragRef.current.moved) row.setPointerCapture?.(event.pointerId);
      dragRef.current.moved = true;
      row.classList.add('is-dragging');
      event.preventDefault();
      row.scrollLeft -= deltaFromLast;
      loopScroll(row);
      syncActive(row);
    }
    const deltaTime = Math.max(8, now - dragRef.current.lastTime);
    dragRef.current.velocity = -deltaFromLast / deltaTime;
    dragRef.current.lastX = event.clientX;
    dragRef.current.lastTime = now;
  };

  const endDrag = (event) => {
    const row = rowRef.current;
    if (row?.hasPointerCapture?.(event.pointerId)) row.releasePointerCapture(event.pointerId);
    if (row) row.classList.remove('is-dragging');
    const velocity = dragRef.current.velocity;
    const moved = dragRef.current.moved;
    dragRef.current.active = false;
    if (moved && Math.abs(velocity) > 0.05) glide(velocity);
    window.setTimeout(() => {
      dragRef.current.moved = false;
      loopScroll(row);
      syncActive(row);
    }, 80);
  };

  return (
    <section className={`work-category work-category-${category.id}`} aria-label={t(category.title, lang)}>
      <div className="work-category-head">
        <div>
          <h3>{t(category.title, lang)}</h3>
          <p>{t(category.summary, lang)}</p>
        </div>
        <div className="rail-controls">
          <button data-magnetic type="button" onClick={() => scrollByCard(-1)} aria-label="Previous">
            <ChevronLeft size={18} />
          </button>
          <span>
            {String(activeIndex + 1).padStart(2, '0')} / {String(categoryProjects.length).padStart(2, '0')}
          </span>
          <button data-magnetic type="button" onClick={() => scrollByCard(1)} aria-label="Next">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div
        className="project-row"
        ref={rowRef}
        onScroll={() => {
          loopScroll();
          syncActive();
        }}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
      >
        {loopedProjects.map((project, index) => (
          <button
            type="button"
            className="project-card"
            key={`${project.id}-${index}`}
            onClick={() => {
              if (!dragRef.current.moved) onOpenProject(project.id);
            }}
          >
            <span className="project-year">{project.year}</span>
            <div className={`project-media${project.image ? '' : ' project-media-pending'}${project.imageFit === 'contain' ? ' project-media-contain' : ''}`}>
              {project.image ? (
                <img src={project.image} alt="" draggable="false" loading="lazy" />
              ) : null}
            </div>
            <div className="project-card-copy">
              <span>{t(project.type, lang)}</span>
              <h4>{t(project.title, lang)}</h4>
              <p>{getProjectShort(project, lang)}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function PinnedCapabilitySection({ lang, motionEnabled }) {
  const sectionRef = useRef(null);
  const activeRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    if (!sectionRef.current) return undefined;
    if (!motionEnabled) {
      activeRef.current = 0;
      setActiveIndex(0);
      return undefined;
    }

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.pin-story-panel');
      if (!panels.length) return;

      gsap.set(panels, { autoAlpha: 0, y: 26 });
      gsap.set(panels[0], { autoAlpha: 1, y: 0 });

      const showPanel = (nextIndex) => {
        panels.forEach((panel, index) => {
          gsap.to(panel, {
            autoAlpha: index === nextIndex ? 1 : 0,
            y: index === nextIndex ? 0 : 26,
            duration: index === nextIndex ? 0.48 : 0.28,
            ease: index === nextIndex ? 'power2.out' : 'power2.inOut',
            overwrite: true,
          });
        });
      };

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top+=72',
        end: '+=220%',
        pin: true,
        scrub: 0.42,
        anticipatePin: 1,
        onUpdate: (self) => {
          const rawIndex = Math.floor(self.progress * pinnedStories.length);
          const nextIndex = Math.min(pinnedStories.length - 1, rawIndex);
          if (nextIndex === activeRef.current) return;
          activeRef.current = nextIndex;
          setActiveIndex(nextIndex);
          showPanel(nextIndex);
        },
      });

      gsap.to('.pin-story-sheen', {
        xPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [lang, motionEnabled]);

  return (
    <section className={`pin-story-section${motionEnabled ? ' is-motion-enabled' : ' is-static'}`} ref={sectionRef}>
      <div className="pin-story-shell">
        <div className="pin-story-copy">
          <span>{lang === 'zh' ? '能力展开' : 'Capability Narrative'}</span>
          <h2>{lang === 'zh' ? '先看能力如何从作品里长出来。' : 'See how capability grows out of the work.'}</h2>
          <p>
            {lang === 'zh'
              ? '这一层固定一屏，把首页里的项目重新卷成几条清晰能力线，再进入后面的总览。'
              : 'This layer stays pinned for one screen, regrouping the portfolio into a few clear capability lines before the summary below.'}
          </p>
        </div>

        {motionEnabled ? (
          <div className="pin-story-stage">
            <div className="pin-story-progress" aria-hidden="true">
              {pinnedStories.map((story, index) => (
                <div className={`pin-story-step${index === activeIndex ? ' is-active' : ''}`} key={story.id}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{t(story.label, lang)}</strong>
                </div>
              ))}
            </div>
            <div className="pin-story-viewport">
              <div className="pin-story-sheen" aria-hidden="true" />
              {pinnedStories.map((story, index) => (
                <article className={`pin-story-panel${index === activeIndex ? ' is-active' : ''}`} key={story.id}>
                  <figure className="pin-story-media">
                    <img src={story.image} alt="" loading="lazy" />
                  </figure>
                  <div className="pin-story-meta">
                    <span>{t(story.label, lang)}</span>
                    <h3>{t(story.title, lang)}</h3>
                    <p>{t(story.body, lang)}</p>
                    <div className="pin-story-evidence">
                      {story.projects.map((projectId) => {
                        const project = projects.find((item) => item.id === projectId);
                        return project ? <b key={projectId}>{t(project.title, lang)}</b> : null;
                      })}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="pin-story-static-grid">
            {pinnedStories.map((story) => (
              <article className="pin-story-static-card" key={story.id}>
                <figure className="pin-story-media">
                  <img src={story.image} alt="" loading="lazy" />
                </figure>
                <div className="pin-story-meta">
                  <span>{t(story.label, lang)}</span>
                  <h3>{t(story.title, lang)}</h3>
                  <p>{t(story.body, lang)}</p>
                  <div className="pin-story-evidence">
                    {story.projects.map((projectId) => {
                      const project = projects.find((item) => item.id === projectId);
                      return project ? <b key={projectId}>{t(project.title, lang)}</b> : null;
                    })}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

const palifoodCenterSlides = [
  '/portfolio/palifood-showcase/p2-center-fit-onboarding-1.webp',
  '/portfolio/palifood-showcase/p2-center-fit-onboarding-2.webp',
  '/portfolio/palifood-showcase/p2-center-fit-onboarding-3.webp',
];

const palifoodBackgroundColumns = [
  {
    className: 'palifood-background-column--left-a',
    screens: [
      '/portfolio/palifood-showcase/p2-left-top-auth.webp',
      '/portfolio/palifood-showcase/p2-left-bottom-workbench.webp',
    ],
  },
  {
    className: 'palifood-background-column--left-b',
    screens: [
      '/portfolio/palifood-showcase/p2-left-top-nexus.webp',
      '/portfolio/palifood-showcase/p2-left-bottom-generation.webp',
    ],
  },
  {
    className: 'palifood-background-column--right-a',
    screens: [
      '/portfolio/palifood-showcase/p2-right-top-result.webp',
      '/portfolio/palifood-showcase/p2-right-bottom-community.webp',
    ],
  },
  {
    className: 'palifood-background-column--right-b',
    screens: [
      '/portfolio/palifood-showcase/p2-right-top-archive.webp',
      '/portfolio/palifood-showcase/p2-right-bottom-settings.webp',
    ],
  },
];

const repeatPalifoodScreens = (screens, times = 4) =>
  Array.from({ length: times }, () => screens).flat();

function PaiFoodScrollShowcase({ motionEnabled }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reduceForViewport = window.matchMedia('(max-width: 760px)').matches;

    const renderProgress = (value) => {
      const progress = Math.min(1, Math.max(0, value));
      const wallProgress = Math.min(1, Math.max(0, (progress - 0.18) / 0.82));
      const slideProgress = Math.min(1, Math.max(0, (progress - 0.08) / 0.84));
      const handProgress = Math.min(1, Math.max(0, (progress - 0.08) / 0.92));
      section.style.setProperty('--palifood-wall-y', `${(-1580 * wallProgress).toFixed(1)}px`);
      section.style.setProperty('--palifood-hand-lift', `${(42 * handProgress).toFixed(1)}px`);
      section.style.setProperty('--palifood-slide-x', `${(-200 * slideProgress).toFixed(2)}%`);
    };

    renderProgress(0);

    if (!motionEnabled || reduceForViewport) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.max(window.innerHeight * 2.9, 2300)}`,
        pin: true,
        scrub: 0.42,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onEnter: () => document.body.classList.add('is-palifood-showcase-active'),
        onEnterBack: () => document.body.classList.add('is-palifood-showcase-active'),
        onLeave: () => document.body.classList.remove('is-palifood-showcase-active'),
        onLeaveBack: () => document.body.classList.remove('is-palifood-showcase-active'),
        onUpdate: (self) => renderProgress(self.progress),
        onRefresh: (self) => renderProgress(self.progress || 0),
      });
    }, section);

    return () => {
      document.body.classList.remove('is-palifood-showcase-active');
      ctx.revert();
    };
  }, [motionEnabled]);

  return (
    <section className={`palifood-scroll-showcase${motionEnabled ? '' : ' is-static'}`} ref={sectionRef} aria-label="Pai Li Shi mobile flow showcase">
      <div className="palifood-showcase-stage">
        <div className="palifood-background-grid" aria-hidden="true">
          {palifoodBackgroundColumns.map((column) => (
            <div className={`palifood-background-column ${column.className}`} key={column.className}>
              {repeatPalifoodScreens(column.screens).map((src, index) => (
                <img
                  className="palifood-background-screen"
                  src={src}
                  alt=""
                  key={`${column.className}-${src}-${index}`}
                  loading="eager"
                  fetchPriority="high"
                />
              ))}
            </div>
          ))}
        </div>
        <div className="palifood-hand-stage">
          <div className="palifood-hand-composite" aria-hidden="true">
            <div className="palifood-hand-screen">
              <div className="palifood-hand-screen-track">
                {palifoodCenterSlides.map((src) => (
                  <img
                    className="palifood-hand-screen-slide"
                    src={src}
                    alt=""
                    key={src}
                    loading="eager"
                    fetchPriority="high"
                  />
                ))}
              </div>
            </div>
            <img
              className="palifood-hand-reference"
              src="/portfolio/palifood-showcase/hand-user-black-mask.png"
              alt=""
              loading="eager"
              fetchPriority="high"
            />
            <span className="palifood-hand-dynamic-island" />
          </div>
        </div>
      </div>
    </section>
  );
}

function getMediaSrc(media) {
  return typeof media === 'string' ? media : media?.src || '';
}

function getMediaType(media) {
  return typeof media === 'string' ? 'image' : media?.type || 'image';
}

function getMediaLabel(media) {
  return typeof media === 'string' ? '' : media?.label || '';
}

function ScrollFrameSequence({ frames, effect = 'crossfade' }) {
  const rootRef = useRef(null);
  const frameSources = useMemo(
    () => (Array.isArray(frames) ? frames.filter(Boolean) : []),
    [frames]
  );
  const [sequenceState, setSequenceState] = useState({ activeIndex: 0, phase: 'before', progress: 0 });

  useEffect(() => {
    if (!frameSources.length) {
      return undefined;
    }

    frameSources.forEach((src) => {
      const image = new Image();
      image.src = src;
    });

    let frame = 0;

    const updateFrame = () => {
      frame = 0;
      const root = rootRef.current;
      const figure = root?.closest('figure') || root;
      if (!figure) return;

      const rect = figure.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 1;
      const stickyTop = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 68;
      const stickyHeight = root.getBoundingClientRect().height || viewportHeight - stickyTop;
      const travel = Math.max(1, rect.height - stickyHeight);
      const rawProgress = (stickyTop - rect.top) / travel;
      const progress = Math.min(1, Math.max(0, rawProgress));
      const phase = rawProgress <= 0 ? 'before' : rawProgress >= 1 ? 'after' : 'active';
      const framePosition = progress * (frameSources.length - 1);
      const nextIndex = Math.min(
        frameSources.length - 1,
        Math.max(0, Math.round(framePosition))
      );

      setSequenceState((current) => (
        current.activeIndex === nextIndex && current.phase === phase && Math.abs(current.progress - progress) < 0.001
          ? current
          : { activeIndex: nextIndex, phase, progress }
      ));
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateFrame);
    };

    requestUpdate();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, [frameSources]);

  if (!frameSources.length) {
    return null;
  }

  const isRadialWave = effect === 'radialWave' && frameSources.length >= 2;
  const isFrameSnap = effect === 'frameSnap';
  const framePosition = sequenceState.progress * Math.max(0, frameSources.length - 1);
  const lowerFrameIndex = Math.floor(framePosition);
  const upperFrameIndex = Math.min(frameSources.length - 1, lowerFrameIndex + 1);
  const upperFrameOpacity = framePosition - lowerFrameIndex;
  const getFrameOpacity = (index) => {
    if (frameSources.length <= 1) return 1;
    if (isFrameSnap) return index === sequenceState.activeIndex ? 1 : 0;
    if (index === lowerFrameIndex) return 1 - upperFrameOpacity;
    if (index === upperFrameIndex) return upperFrameOpacity;
    return 0;
  };
  const waveProgress = (() => {
    const normalized = Math.min(1, Math.max(0, (sequenceState.progress - 0.08) / 0.58));
    return 1 - Math.pow(1 - normalized, 3);
  })();
  const waveRadius = 1 + waveProgress * 154;
  const waveBand = 11 + waveProgress * 78;
  const waveStyle = isRadialWave
    ? {
        '--sequence-progress': sequenceState.progress.toFixed(4),
        '--reveal-radius': `${waveRadius.toFixed(2)}%`,
        '--reveal-solid': `${Math.max(0, waveRadius - 16).toFixed(2)}%`,
        '--reveal-soft': `${Math.max(0, waveRadius - 5).toFixed(2)}%`,
        '--wave-inner': `${Math.max(0, waveBand - 4).toFixed(2)}%`,
        '--wave-mid': `${waveBand.toFixed(2)}%`,
        '--wave-outer': `${Math.min(150, waveBand + 9).toFixed(2)}%`,
        '--wave-opacity': (Math.sin(waveProgress * Math.PI) * 0.5).toFixed(4),
      }
    : undefined;

  return (
    <div
      ref={rootRef}
      className={`detail-scroll-frame-sequence is-${sequenceState.phase}`}
      data-sequence-effect={isRadialWave ? 'radial-wave' : isFrameSnap ? 'frame-snap' : 'crossfade'}
      data-active-frame={sequenceState.activeIndex + 1}
      data-progress={sequenceState.progress.toFixed(4)}
      style={waveStyle}
    >
      {isRadialWave ? (
        <>
          <img
            className="detail-sequence-base"
            src={frameSources[0]}
            alt=""
            loading="eager"
            style={{ opacity: 1 }}
          />
          <img
            className="detail-sequence-reveal"
            src={frameSources[frameSources.length - 1]}
            alt=""
            loading="eager"
          />
          <span className="detail-sequence-wave" aria-hidden="true" />
        </>
      ) : (
        frameSources.map((src, index) => (
          <img
            key={`${src}-${index}`}
            className={index === sequenceState.activeIndex ? 'is-active' : ''}
            src={src}
            alt=""
            loading={index <= 1 ? 'eager' : 'lazy'}
            style={{ opacity: getFrameOpacity(index) }}
          />
        ))
      )}
    </div>
  );
}

function DetailMediaAnnotations({ annotations, lang, motionEnabled, exitOnLeave = false, enterFromEdge = false }) {
  const overlayRef = useRef(null);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay || !annotations.length) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const callouts = Array.from(overlay.querySelectorAll('.detail-media-callout'));
    const lines = Array.from(overlay.querySelectorAll('.detail-media-callout-line'));
    const dots = callouts.map((callout) => callout.querySelector('.detail-media-callout-dot'));
    const labels = callouts.map((callout) => callout.querySelector('.detail-media-callout-copy'));
    const getEntryOffset = (index) => {
      const enterFrom = callouts[index]?.dataset.enter;
      if (!enterFromEdge) return enterFrom === 'left' ? -68 : 68;
      const overlayBounds = overlay.getBoundingClientRect();
      const labelBounds = labels[index].parentElement.getBoundingClientRect();
      return enterFrom === 'left'
        ? -(labelBounds.right - overlayBounds.left + 24)
        : overlayBounds.right - labelBounds.left + 24;
    };
    const revealOrder = annotations
      .map((annotation, index) => ({ index, y: annotation.point[1] }))
      .sort((a, b) => a.y - b.y)
      .map(({ index }) => index);
    const ctx = gsap.context(() => {
      if (!motionEnabled || prefersReducedMotion) {
        gsap.set(lines, { strokeDashoffset: 0 });
        gsap.set(dots, { opacity: 1, scale: 1 });
        gsap.set(labels, { opacity: 1, x: 0, y: 0 });
        return;
      }

      gsap.set(lines, { strokeDashoffset: 1000 });
      gsap.set(dots, { opacity: 0, scale: 0.6, transformOrigin: 'center' });
      labels.forEach((label, index) => {
        gsap.set(label, { opacity: 0, x: () => getEntryOffset(index), y: enterFromEdge ? 0 : 6 });
      });

      const timeline = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: overlay,
          start: 'top 72%',
          end: exitOnLeave ? 'bottom 8%' : 'center 55%',
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });

      revealOrder.forEach((index, orderIndex) => {
        const offset = orderIndex * 0.09;
        timeline
          .to(lines[index], { strokeDashoffset: 0, duration: 0.28 }, offset)
          .to(dots[index], { opacity: 1, scale: 1, duration: 0.18 }, offset + 0.06);
        if (enterFromEdge) {
          timeline.fromTo(labels[index],
            { opacity: 0, x: () => getEntryOffset(index), y: 0 },
            { opacity: 1, x: 0, y: 0, duration: 0.5, ease: 'power3.out', immediateRender: false },
            offset + 0.08);
        } else {
          timeline.to(labels[index], { opacity: 1, x: 0, y: 0, duration: 0.38, ease: 'power3.out' }, offset + 0.08);
        }
      });
      if (exitOnLeave) {
        revealOrder.forEach((index, orderIndex) => {
          const offset = 1.8 + orderIndex * 0.055;
          timeline
            .to(labels[index], {
              opacity: 0,
              x: () => enterFromEdge ? getEntryOffset(index) : (callouts[index]?.dataset.enter === 'left' ? -28 : 28),
              y: enterFromEdge ? 0 : -4,
              duration: 0.3,
              ease: 'power2.in',
            }, offset)
            .to(dots[index], { opacity: 0, scale: 0.6, duration: 0.22 }, offset + 0.05)
            .to(lines[index], { strokeDashoffset: 1000, duration: 0.28 }, offset + 0.02);
        });
      }
    }, overlay);

    return () => ctx.revert();
  }, [annotations, lang, motionEnabled, exitOnLeave, enterFromEdge]);

  return (
    <div ref={overlayRef} className="detail-media-annotations" data-exit-on-leave={exitOnLeave} data-enter-from-edge={enterFromEdge}>
      <svg className="detail-media-callout-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {annotations.map((annotation, index) => (
          <polyline
            className="detail-media-callout-line"
            key={`line-${index}`}
            points={[annotation.point, ...(annotation.bends || []).slice().reverse(), annotation.label]
              .map((point) => point.join(','))
              .join(' ')}
          />
        ))}
      </svg>
      {annotations.map((annotation, index) => (
        <div
          className="detail-media-callout"
          data-side={annotation.side || 'right'}
          data-enter={enterFromEdge ? annotation.side || 'right' : (annotation.label[0] < annotation.point[0] ? 'left' : 'right')}
          key={`${t(annotation.title, lang)}-${index}`}
          style={{
            '--callout-point-x': `${annotation.point[0]}%`,
            '--callout-point-y': `${annotation.point[1]}%`,
            '--callout-label-x': `${annotation.label[0]}%`,
            '--callout-label-y': `${annotation.label[1]}%`,
          }}
        >
          <span className="detail-media-callout-dot" aria-hidden="true" />
          <span className="detail-media-callout-label">
            <span className="detail-media-callout-copy" data-number={String(index + 1).padStart(2, '0')}>
              <strong>{t(annotation.title, lang)}</strong>
              <span>{t(annotation.body, lang)}</span>
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

function ProjectDetail({ lang, project, onBack, onOpenProject, motionEnabled }) {
  const mediaGridRef = useRef(null);
  const rawDetailMedia = project.gallery?.length ? project.gallery : project.image ? [project.image] : [];
  const detailVideo = project.detailVideo || '';
  const referenceHeroMedia = {};
  const heroMedia = referenceHeroMedia[project.id];
  const detailMedia =
    heroMedia
      ? [heroMedia, ...rawDetailMedia.filter((media) => getMediaSrc(media) !== heroMedia)]
      : rawDetailMedia;
  const caseStudy = getCaseStudy(project, lang);
  const mediaKind = getDetailMediaKind(project, caseStudy);
  const heroCopy = getDetailHeroCopy(project, lang, caseStudy);
  const mediaNarrative = Array.isArray(project.mediaNarrative) ? project.mediaNarrative : [];
  const detailMediaLabel = project.detailMediaLabel ? t(project.detailMediaLabel, lang) : getDetailMediaLabel(mediaKind, lang);
  const launchNote = project.launchNote ? t(project.launchNote, lang) : '';
  const liveUrl = project.liveUrl || project.externalUrl || project.websiteUrl || '';
  const getLegacyFigureClass = (src) => {
    if (project.id === 'smart-waste' && src.includes('portable-business-case-')) {
      return 'detail-media-product-wide-frame';
    }
    if (project.id === 'heart-bracelet' && src.includes('heart-bracelet-detail-')) {
      return src.includes('heart-bracelet-detail-01')
        ? 'detail-media-heart-bracelet-frame detail-media-heart-bracelet-fit'
        : 'detail-media-heart-bracelet-frame detail-media-heart-bracelet-cover';
    }
    if (project.id === 'cat-turntable' && src.includes('cat-toy-detail-')) {
      return 'detail-media-product-wide-frame';
    }
    if (project.id === 'momenta-touch' && src.includes('momenta-detail-')) {
      return 'detail-media-momenta-frame';
    }
    if (project.id === 'miro-hardware' && src.includes('miro-hardware-detail-')) {
      return 'detail-media-product-wide-frame';
    }
    if (project.id === 'cross-ripple' && src.includes('watsu-detail-')) {
      return 'detail-media-product-wide-frame';
    }
    if (project.id === 'cup-cup' && src.includes('cup-cup-detail-')) {
      return 'detail-media-product-wide-frame';
    }
    if (src.includes('palifood-handheld-fresh.png')) {
      return 'detail-media-palifood-hero';
    }
    if (
      src.includes('miro-new-cover.png') ||
      src.includes('capstone-device-views.png') ||
      src.includes('cbs5502-evidence-board.png') ||
      src.includes('tcm-full-process-board.png')
    ) {
      return 'detail-media-source-contain detail-media-full-contain detail-media-board-light';
    }
    if (src.includes('cbs5502-data-cleaning.png')) {
      return 'detail-media-source-contain';
    }
    if (src.includes('hydrotherapy-clean.jpg') || src.includes('cmf-electronics-source-cover.jpg')) {
      return 'detail-media-fit-light';
    }
    if (src.includes('food-health-feedback-model-board.png')) {
      return 'detail-media-source-contain detail-media-full-contain detail-media-board-light';
    }
    return undefined;
  };
  const getFigureClass = (media) => {
    const src = getMediaSrc(media);
    const customClass = typeof media === 'string' ? '' : media?.className || '';
    const legacyClass = getLegacyFigureClass(src);
    return [customClass, legacyClass].filter(Boolean).join(' ') || undefined;
  };

  useEffect(() => {
    const grid = mediaGridRef.current;
    if (!grid || !project.annotationExitOnLeave) return undefined;
    let frame = 0;
    const refresh = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const observer = new ResizeObserver(refresh);
    observer.observe(grid);
    grid.addEventListener('load', refresh, true);
    refresh();
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      grid.removeEventListener('load', refresh, true);
    };
  }, [project.id, project.annotationExitOnLeave]);

  useEffect(() => {
    const root = mediaGridRef.current;
    const firstFigure = root?.querySelector('figure:first-child');
    const firstImage = firstFigure?.querySelector('img');
    if (!firstFigure || !firstImage || !root.matches('.detail-media-digital') || project.id === 'palifood' || project.id === 'miro') {
      return undefined;
    }

    let frame = 0;

    const updateTilt = () => {
      frame = 0;
      const rect = firstFigure.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 1;
      const startTop = viewportHeight * 0.38;
      const endTop = viewportHeight * 0.09;
      const range = startTop - endTop || 1;
      const progress = Math.min(1, Math.max(0, (startTop - rect.top) / range));
      const isMobile = window.matchMedia('(max-width: 700px)').matches;
      const baseTilt = isMobile ? 7 : 10;
      const tilt = baseTilt * (1 - progress);
      const scaleBoost = isMobile ? 0.03 : 0.04;
      const scale = 1.02 + scaleBoost * (1 - progress);
      firstImage.style.setProperty('--detail-tilt-x', `${tilt.toFixed(3)}deg`);
      firstImage.style.setProperty('--detail-tilt-scale', scale.toFixed(3));
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateTilt);
    };

    requestUpdate();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      firstImage.style.removeProperty('--detail-tilt-x');
      firstImage.style.removeProperty('--detail-tilt-scale');
    };
  }, [project.id, caseStudy.kind, detailMedia.length]);

  return (
    <main className="detail-page" data-project-id={project.id}>
      <button className="back-button" type="button" onClick={onBack}>
        <ChevronLeft size={18} />
        {copy[lang].back}
      </button>
      <section className="detail-hero">
        <div className="detail-title">
          <span>{heroCopy.kicker}</span>
          <h1>{heroCopy.title}</h1>
          <p>{heroCopy.summary}</p>
        </div>
        <div className="detail-meta">
          <dl>
            {project.year ? <div>
              <dt>{copy[lang].year}</dt>
              <dd>{project.year}</dd>
            </div> : null}
            {project.role ? <div>
              <dt>{copy[lang].role}</dt>
              <dd>{t(project.role, lang)}</dd>
            </div> : null}
            {project.source ? <div>
              <dt>{heroCopy.statusLabel}</dt>
              <dd>{t(project.source, lang)}</dd>
            </div> : null}
          </dl>
        </div>
      </section>
      {project.id === 'palifood' ? (
        <PaiFoodScrollShowcase motionEnabled={motionEnabled} />
      ) : null}
      {project.id === 'sport' ? (
        <WasteFlowCaseStudy />
      ) : (
      <section ref={mediaGridRef} className={`detail-media-grid detail-media-${mediaKind} detail-media-project-${project.id}${project.fullBleedGallery ? " detail-media-edge" : ""}`}>
        {detailVideo ? (
          <figure className="detail-media-video-frame">
            <video src={detailVideo} autoPlay muted loop playsInline controls preload="metadata" />
            <figcaption>{detailMediaLabel}</figcaption>
          </figure>
        ) : null}
        {detailMedia.length ? (
          detailMedia.map((media, index) => {
            if (media.study) return <CmfStudy key={media.study} id={media.study} lang={lang} motionEnabled={motionEnabled}/>;
            if (media.caseExperience) return <CaseExperience key="case-experience" lang={lang} />;
            if (media.bonePanel) return <BonePanel key={media.bonePanel} media={media} lang={lang} />;
            if (media.watchSlide) return <WatchPanel key={media.watchSlide} media={media} lang={lang} />;
            const src = getMediaSrc(media);
            const mediaType = getMediaType(media);
            const mediaLabel = t(getMediaLabel(media), lang);
            const showDefaultFigureLabel = index === 0 && !(project.id === 'momenta' && detailVideo);
            const figureLabel = project.hideDetailMediaLabel
              ? ''
              : mediaLabel || (showDefaultFigureLabel ? detailMediaLabel : '');
            const mobileSrc = media?.portraitSrc || detailMobileSources[project.id]?.[src];
            const mediaNote = typeof media === 'string' ? null : media?.note || null;
            const narrative = project.id === 'momenta' ? mediaNote : mediaNarrative[index];
            const narrativeTone = typeof narrative === 'object' && narrative?.tone ? narrative.tone : '';
            const annotations = project.mediaAnnotations?.[src] || [];
            const touchCopy = project.id === 'momenta-touch' && index === 3
              ? { title: { en: 'Capture the moment.', zh: '捕捉此刻。' }, body: { en: 'A camera and screen in one compact form.', zh: '将镜头与屏幕融入小巧机身。' } }
              : project.id === 'momenta-touch' && index === 4
                ? { title: { en: 'Two sides. One story.', zh: '两面，讲述同一个故事。' }, body: { en: 'Capture the scene. Experience it through music.', zh: '记录眼前的场景，用音乐感受此刻。' } }
              : project.id === 'momenta-touch' && index === 5
              ? { title: { en: 'See the moment.', zh: '看见此刻。' }, body: { en: 'A lens for the world around you.', zh: '用镜头记录身边的世界。' } }
              : project.id === 'momenta-touch' && index === 6
                ? { title: { en: 'Simple by design.', zh: '简单，恰到好处。' }, body: { en: 'A tactile switch for straightforward interaction.', zh: '通过侧面开关，轻松开启交互。' } }
                : null;
            const figureClassName = [getFigureClass(media), annotations.length ? 'detail-media-annotated' : '', project.id === 'momenta-touch' && index >= 3 ? 'momenta-touch-panel' : '']
              .filter(Boolean)
              .join(' ') || undefined;
            return (
              <React.Fragment key={`${src}-${index}`}>
                <figure className={figureClassName}>
                  {mediaType === 'video' ? (
                    <video src={src} autoPlay muted loop playsInline controls preload="metadata" />
                  ) : mediaType === 'frameSequence' ? (
                    <ScrollFrameSequence frames={media.frames || [src]} effect={media.effect} />
                  ) : mobileSrc ? (
                    <picture>
                      <source media={media?.portraitSrc ? "(max-aspect-ratio: 3/4)" : "(max-width: 700px)"} srcSet={mobileSrc} />
                      <img src={src} alt="" loading={index === 0 ? 'eager' : 'lazy'} />
                    </picture>
                  ) : (
                    <img src={src} width={media?.width} height={media?.height} alt={t(media?.alt, lang)} loading={index === 0 ? 'eager' : 'lazy'} />
                  )}
                  {touchCopy ? <div className="momenta-touch-copy"><h2>{t(touchCopy.title, lang)}</h2><p>{t(touchCopy.body, lang)}</p></div> : null}
                  {annotations.length ? (
                    <DetailMediaAnnotations
                      annotations={annotations}
                      lang={lang}
                      motionEnabled={motionEnabled}
                      exitOnLeave={project.annotationExitOnLeave}
                      enterFromEdge={project.annotationEnterFromEdge}
                    />
                  ) : null}
                  {figureLabel ? (
                    <figcaption>{figureLabel}</figcaption>
                  ) : null}
                </figure>
                {project.id === 'smart-waste' && annotations.length > 0 && (
                  <ol className="case-mobile-notes">
                    {annotations.map(item => <li key={item.title.en}>
                      <strong>{t(item.title, lang)}</strong>
                      <p>{t(item.body, lang)}</p>
                    </li>)}
                  </ol>
                )}
                {project.id === 'momenta-touch' && index === 7 ? <div className="momenta-touch-parts-mobile">{annotations.map((item) => <span key={item.title.en}>{t(item.title, lang)}</span>)}</div> : null}
                {narrative ? (
                  <div className={`detail-media-note${narrativeTone === 'dark' ? ' detail-media-note-dark' : ''}`}>
                    <p>{t(narrative, lang)}</p>
                  </div>
                ) : null}
              </React.Fragment>
            );
          })
        ) : null}
      </section>
      )}
      {launchNote ? (
        <section className="project-launch-bridge">
          <div className="project-launch-bridge__copy">
            <span className="project-launch-bridge__eyebrow">
              {lang === 'zh' ? '设计理念' : 'Design concept'}
            </span>
            <p>{launchNote}</p>
          </div>
          {liveUrl ? (
            <a className="project-launch-bridge__link" href={liveUrl} target="_blank" rel="noreferrer">
              <span>{lang === 'zh' ? '立即进入网站' : 'Enter live site'}</span>
              <span aria-hidden="true">↓</span>
            </a>
          ) : null}
        </section>
      ) : null}
      <DetailShowcaseFooter lang={lang} onOpenProject={onOpenProject} motionEnabled={motionEnabled} />
    </main>
  );
}

function getDetailHeroCopy(project, lang, caseStudy) {
  if (project.id === 'miro') {
    return {
      kicker: lang === 'zh' ? '产品 / 网页 / 系统' : 'PRODUCT / WEB / SYSTEM',
      title: lang === 'zh' ? 'Miro 演练系统' : 'Miro Rehearsal System',
      summary:
        lang === 'zh'
          ? '一个跨文化演练系统，帮助个人与团队准备、模拟、复盘，并与 AI 一起成长。'
          : 'A cross-cultural rehearsal system that helps individuals and teams prepare, simulate, review, and grow with AI.',
      statusLabel: copy[lang].source,
    };
  }

  return {
    kicker: t(project.type, lang),
    title: t(project.title, lang),
    summary: project.mediaOnlyDetail ? t(project.detailLead || project.summary, lang) : caseStudy.headline,
    statusLabel: copy[lang].source,
  };
}

function getDetailMediaLabel(kind, lang) {
  const labels = {
    digital: { en: 'Website prototype', zh: '网站原型' },
    research: { en: 'Research evidence', zh: '研究证据' },
    product: { en: 'Product evidence', zh: '产品证据' },
    cmf: { en: 'CMF evidence', zh: 'CMF 证据' },
  };
  return labels[kind]?.[lang] || labels.product[lang];
}

function getDetailMediaKind(project, caseStudy) {
  const visualOverrides = {
    'miro-governance': 'digital',
  };
  return visualOverrides[project.id] || caseStudy.kind;
}

function processCopy(project, lang, index) {
  const title = t(project.title, lang);
  const type = t(project.type, lang);
  const role = t(project.role, lang);
  const evidence = project.evidence[lang][index % project.evidence[lang].length];
  const zh = [
    `${title} 的起点不是单张效果图，而是一个明确场景：${t(project.summary, 'zh')}`,
    `项目先把目标用户、使用场景和限制条件拆开，再决定它应该属于 ${type}。`,
    `结构阶段关注信息、动作或硬件构成，保证后面的界面、模型或系统不是孤立视觉。`,
    `执行阶段由 ${role} 支撑，把研究判断落实到可浏览、可演示或可生产的证据。`,
    `视觉和效果图只保留图像主体，PPT/PDF 里的说明文字会在网页中重新排版。`,
    `最终价值落在可验证证据上：${evidence}。`,
  ];
  const en = [
    `${title} starts from a defined scenario rather than a single rendered image: ${t(project.summary, 'en')}`,
    `The project first separates audience, context, and constraints before placing it under ${type}.`,
    `The structure stage focuses on information, action, or hardware composition so the interface, model, or system has a reason to exist.`,
    `Execution is supported by ${role}, turning research judgment into browsable, demonstrable, or production-facing evidence.`,
    `Visuals keep the image content clean; slide captions from PPT/PDF sources are rebuilt as native website copy.`,
    `The result is evaluated through evidence: ${evidence}.`,
  ];
  return (lang === 'zh' ? zh : en)[index];
}

function About({ lang, motionEnabled, onOpenProject }) {
  const sectionRef = useRef(null);
  const activeExpansionLabelRef = useRef(null);
  const activeExpansionProjectRef = useRef(expansionCards[0]?.label ?? '');
  const [shouldLoadExpansionImages, setShouldLoadExpansionImages] = useState(false);
  const [expansionLoadedSources, setExpansionLoadedSources] = useState({});

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window === 'undefined') return undefined;

    let earlyWarmupTimer = 0;

    const primeExpansionBlobSources = () => {
      warmExpansionImages();
      loadExpansionImageBlobSources()
        .then((sources) => {
          setExpansionLoadedSources(sources);
        })
        .catch(() => {});
    };

    const activateExpansionImages = () => {
      if (earlyWarmupTimer) {
        window.clearTimeout(earlyWarmupTimer);
        earlyWarmupTimer = 0;
      }
      primeExpansionBlobSources();
      setShouldLoadExpansionImages(true);
    };

    earlyWarmupTimer = window.setTimeout(() => {
      earlyWarmupTimer = 0;
      primeExpansionBlobSources();
    }, 650);

    if (!('IntersectionObserver' in window)) {
      const timer = window.setTimeout(activateExpansionImages, 8000);
      return () => {
        if (earlyWarmupTimer) window.clearTimeout(earlyWarmupTimer);
        window.clearTimeout(timer);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        activateExpansionImages();
        observer.disconnect();
      },
      { rootMargin: '1800px 0px 1800px 0px', threshold: 0 },
    );

    observer.observe(section);
    return () => {
      if (earlyWarmupTimer) window.clearTimeout(earlyWarmupTimer);
      observer.disconnect();
    };
  }, []);

  useLayoutEffect(() => {
    if (!sectionRef.current || !motionEnabled) return undefined;

    let cleanupWheelHandler = () => {};
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const title = section.querySelector('.expansion-title-stack');
      const meta = section.querySelector('.expansion-active-meta');
      const description = section.querySelector('.expansion-description');
      const activeLabel = activeExpansionLabelRef.current;
      const cards = expansionCards
        .map((card) => ({
          data: card,
          node: section.querySelector(`[data-expansion-card="${card.id}"]`),
        }))
        .filter((item) => item.node);

      const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
      const clamp01 = (value) => clamp(value, 0, 1);
      const easeOutCubic = (value) => 1 - (1 - value) ** 3;
      const wrapDelta = (value, total) => {
        if (!total) return 0;
        const half = total / 2;
        return ((((value + half) % total) + total) % total) - half;
      };
      const progressState = { value: 0 };
      const wheelState = { offset: 0 };
      let wheelTargetOffset = 0;

      const updateActiveProject = (label) => {
        if (activeExpansionProjectRef.current !== label) {
          activeExpansionProjectRef.current = label;
          if (activeLabel) {
            activeLabel.textContent = label;
          }
        }
      };

      const renderExpansion = (progress = 0) => {
        const width = section.offsetWidth;
        const height = section.offsetHeight;
        const mobile = window.matchMedia('(max-width: 820px)').matches;
        const visibleCards = cards.filter(({ data }) => !(mobile && data.mobileExtra));
        const hiddenCards = cards.filter(({ data }) => mobile && data.mobileExtra);
        const totalCards = Math.max(visibleCards.length, 1);
        const introStart = mobile ? 0.22 : 0.16;
        const introSpan = mobile ? 0.22 : 0.28;
        const intro = easeOutCubic(clamp01((progress - introStart) / introSpan));
        const orbitStart = mobile ? 0.36 : 0.36;
        const orbitSpan = mobile ? 0.58 : 0.56;
        const orbitProgress = clamp01((progress - orbitStart) / orbitSpan);
        const titleProgress = clamp01(progress / 0.42);
        const wheelPhase = wheelState.offset % totalCards;
        const orbitPhase = 2 + orbitProgress * totalCards * (mobile ? 0.72 : 0.96) + wheelPhase;
        const step = mobile ? 28 : 20.25;
        const maxVisibleDelta = mobile ? 2.05 : 3.08;
        const edgeWindow = mobile ? 0.5 : 0.42;
        const centerX = width * 0.5;
        const orbitOriginY = height * (mobile ? 1.14 : 1.22);
        const orbitRadius = mobile ? height * 0.76 : Math.min(width * 0.545, height * 0.82);
        const introDrop = (1 - intro) * height * (mobile ? 0.3 : 0.36);
        const safeTopRatio = mobile
          ? clamp(0.56 - titleProgress * 0.22, 0.3, 0.56)
          : clamp(0.66 - titleProgress * 0.48, 0.16, 0.58);
        const safeTop = height * safeTopRatio;
        let activeCard = visibleCards[0];
        let activeDistance = Number.POSITIVE_INFINITY;
        let activeGeometry = null;
        const targetVisibleCount = Math.min(mobile ? 5 : 7, totalCards);
        const activeCardIndexes = new Set(
          visibleCards
            .map((_, index) => ({
              index,
              delta: wrapDelta(index - orbitPhase, totalCards),
            }))
            .sort((a, b) => Math.abs(a.delta) - Math.abs(b.delta))
            .slice(0, targetVisibleCount)
            .map((item) => item.index),
        );

        hiddenCards.forEach(({ node }) => {
          gsap.set(node, { autoAlpha: 0, pointerEvents: 'none' });
        });

        visibleCards.forEach(({ data, node }, index) => {
          const delta = wrapDelta(index - orbitPhase, totalCards);
          const absDelta = Math.abs(delta);
          if (!activeCardIndexes.has(index)) {
            gsap.set(node, {
              autoAlpha: 0,
              pointerEvents: 'none',
              filter: 'blur(0px)',
              '--edge-wash-opacity': 0,
              '--bottom-wash-opacity': 0,
            });
            node.dataset.orbitDelta = delta.toFixed(3);
            node.dataset.orbitRotate = '0';
            return;
          }

          const angle = delta * step;
          const radians = (angle * Math.PI) / 180;
          const rawX = centerX + Math.sin(radians) * orbitRadius;
          const rawY = orbitOriginY - Math.cos(radians) * orbitRadius + introDrop;
          const topFocus = clamp01(1 - absDelta / (maxVisibleDelta + 0.18));
          const baseScale = mobile ? 0.76 + topFocus * 0.15 : 0.74 + topFocus * 0.18;
          const cardHalf = (node.offsetWidth * baseScale) / 2;
          const x = rawX;
          const y = rawY;
          const cardTop = rawY - cardHalf;
          const titleGuardFade = mobile ? clamp01((safeTop - cardTop) / (height * 0.14)) : 0;
          const bottomFade = clamp01((y - height * 0.7) / (height * 0.24));
          const edgeFade = clamp01((absDelta - (mobile ? 1.52 : 2.54)) / edgeWindow);
          const scale = baseScale * (1 - bottomFade * 0.05 - edgeFade * 0.015);
          const rotate = (Math.atan2(x - centerX, orbitOriginY - y) * 180) / Math.PI;
          const opacityFloor = mobile ? 0.46 : 1;
          const opacity = intro * clamp(1 - titleGuardFade * 0.78, opacityFloor, 1);
          const blur = 0;
          const edgeWash = clamp01(edgeFade * 0.88);
          const bottomWash = clamp01(bottomFade * 0.95);

          const activeScore = Math.abs(delta);
          if (activeScore < activeDistance) {
            activeDistance = activeScore;
            activeCard = { data, node };
            activeGeometry = { x, y, scale, size: node.offsetWidth };
          }

          gsap.set(node, {
            x,
            y,
            xPercent: -50,
            yPercent: -50,
            rotate,
            scale,
            autoAlpha: opacity,
            zIndex: Math.round(100 + topFocus * 80 - bottomFade * 30),
            pointerEvents: 'auto',
            filter: `blur(${blur.toFixed(2)}px)`,
            transformOrigin: '50% 50%',
            '--edge-wash-angle': `${delta < 0 ? 90 : 270}deg`,
            '--edge-wash-opacity': edgeWash.toFixed(3),
            '--bottom-wash-opacity': bottomWash.toFixed(3),
          });
          node.dataset.orbitDelta = delta.toFixed(3);
          node.dataset.orbitRotate = rotate.toFixed(3);
        });

        const titleLift = -height * (mobile ? 0.54 : 0.48) * titleProgress;
        const titleOpacity = clamp(1 - clamp01((progress - 0.24) / 0.36) * 0.5, 0.46, 1);
        const textReveal = easeOutCubic(clamp01((progress - 0.32) / 0.22));
        const textExit = clamp01((progress - 0.88) / 0.1);
        const textOpacity = textReveal * (1 - textExit * 0.28);

        if (title) {
          gsap.set(title, {
            y: titleLift,
            scale: 1 - titleProgress * 0.03,
            autoAlpha: titleOpacity,
            '--title-mask-start': `${clamp(6 + titleProgress * 22, 6, 28)}%`,
            '--title-mask-end': `${clamp(88 - titleProgress * 18, 64, 88)}%`,
          });
        }

        if (description) {
          gsap.set(description, {
            y: (1 - textReveal) * 34 - textExit * 12,
            autoAlpha: textOpacity,
          });
        }

        if (meta && activeGeometry) {
          const activeSize = activeGeometry.size * activeGeometry.scale;
          const activeFocus = clamp01(1 - activeDistance / 0.55);
          gsap.set(meta, {
            x: activeGeometry.x,
            y: activeGeometry.y + activeSize * 0.62 + (mobile ? 18 : 24) + (1 - activeFocus) * 10,
            xPercent: -50,
            autoAlpha: textOpacity * (0.42 + activeFocus * 0.58),
          });
        }

        updateActiveProject(activeCard?.data.label ?? expansionCards[0]?.label ?? '');
      };

      renderExpansion(0);

      gsap.to(progressState, {
        value: 1,
        ease: 'none',
        onUpdate: () => renderExpansion(progressState.value),
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => (window.matchMedia('(max-width: 820px)').matches ? '+=1650' : '+=2400'),
          scrub: 0.48,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            progressState.value = self.progress;
            renderExpansion(progressState.value);
          },
        },
      });

      const isInOrbitWheelArea = (event) => {
        const rect = section.getBoundingClientRect();
        if (!rect.width || !rect.height) return false;

        const mobile = window.matchMedia('(max-width: 820px)').matches;
        const padding = mobile ? 28 : 46;
        const isWheelActiveCard = (node) => {
          const style = getComputedStyle(node);
          return style.pointerEvents !== 'none' && Number(style.opacity) > 0.08;
        };
        const cardTarget = event.target?.closest?.('.expansion-card');
        if (cardTarget && isWheelActiveCard(cardTarget)) return true;

        return cards.some(({ node }) => {
          if (!isWheelActiveCard(node)) return false;

          const cardRect = node.getBoundingClientRect();
          return (
            event.clientX >= cardRect.left - padding &&
            event.clientX <= cardRect.right + padding &&
            event.clientY >= cardRect.top - padding &&
            event.clientY <= cardRect.bottom + padding
          );
        });
      };

      const handleExpansionWheel = (event) => {
        if (!isInOrbitWheelArea(event)) return;

        event.preventDefault();
        event.stopPropagation();
        warmExpansionImages();
        setShouldLoadExpansionImages(true);

        const modeScale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
        const primaryDelta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
        const mobile = window.matchMedia('(max-width: 820px)').matches;
        const delta = clamp(primaryDelta * modeScale, mobile ? -380 : -520, mobile ? 380 : 520) * (mobile ? 0.014 : 0.018);
        if (!delta) return;

        wheelTargetOffset += delta;
        gsap.to(wheelState, {
          offset: wheelTargetOffset,
          duration: mobile ? 0.3 : 0.34,
          ease: 'power3.out',
          overwrite: true,
          onUpdate: () => renderExpansion(progressState.value),
        });
      };

      section.addEventListener('wheel', handleExpansionWheel, { passive: false, capture: true });
      cleanupWheelHandler = () => {
        section.removeEventListener('wheel', handleExpansionWheel, true);
      };
    }, sectionRef);

    return () => {
      cleanupWheelHandler();
      ctx.revert();
    };
  }, [motionEnabled]);

  return (
    <section id="product-language" className={`about-section expansion-section${motionEnabled ? '' : ' is-static'}`} ref={sectionRef}>
      <div className="expansion-orbit" aria-hidden="true" />
      <div className="expansion-title-stack">
        <span>{lang === 'zh' ? '产品语言' : 'Product Language'}</span>
        <h2>
          <span>{lang === 'zh' ? '产品语言来自' : 'Language grows from'}</span>
          <span>
            <strong className="text-emphasis">{lang === 'zh' ? '使用与感受' : 'use and feeling'}</strong>
          </span>
          <span>{lang === 'zh' ? '并走向' : 'and moves toward'}</span>
          <span>{lang === 'zh' ? '清晰的识别' : 'clear identity'}</span>
        </h2>
      </div>
      <div className="expansion-cards">
        {expansionCards.map((card) => (
          <button
            type="button"
            className={`expansion-card${card.mobileExtra ? ' is-mobile-extra' : ''}`}
            data-expansion-card={card.id}
            data-expansion-fit={card.imageFit ?? 'cover'}
            style={{
              '--expansion-image-fit': card.imageFit ?? 'cover',
            }}
            key={card.id}
            aria-label={lang === 'zh' ? `打开${card.label}项目` : `Open ${card.label} project`}
            onClick={() => onOpenProject?.(card.projectId)}
          >
            <span className="expansion-card-media" aria-hidden="true">
              {shouldLoadExpansionImages ? (
                <>
                  <img
                    className="expansion-card-bg"
                    src={expansionLoadedSources[card.image] || card.image}
                    alt=""
                    draggable="false"
                    loading="eager"
                    decoding="async"
                    onError={(event) => {
                      event.currentTarget.style.opacity = '0';
                    }}
                  />
                  <img
                    className="expansion-card-img"
                    src={expansionLoadedSources[card.image] || card.image}
                    alt=""
                    draggable="false"
                    loading="eager"
                    decoding="async"
                    onError={(event) => {
                      event.currentTarget.style.opacity = '0';
                    }}
                  />
                </>
              ) : null}
            </span>
          </button>
        ))}
      </div>
      <div className="expansion-active-meta">
        <span className="expansion-red-dot" aria-hidden="true" />
        <strong className="expansion-country-label" ref={activeExpansionLabelRef}>
          {expansionCards[0]?.label}
        </strong>
      </div>
      <p className="expansion-description">
        {lang === 'zh'
          ? '这些作品关注产品如何被看见、触摸、理解和记住。形态、材料、颜色与细节，不只是表层审美，而是建立识别感与信任感的方式。'
          : 'These works focus on how products are seen, touched, understood, and remembered. Form, material, color, and detail are not surface styling, but ways to build identity and trust.'}
      </p>
    </section>
  );
}

function buildAgentCandidateV2(project, score) {
  const evidenceZh = t(project.evidence, 'zh');
  const evidenceEn = t(project.evidence, 'en');

  return {
    projectId: project.id,
    route: `/?project=${project.id}`,
    category: project.category || null,
    score,
    aliases: agentProjectAliases[project.id] || [],
    title: {
      zh: t(project.title, 'zh'),
      en: t(project.title, 'en'),
    },
    type: {
      zh: t(project.type, 'zh'),
      en: t(project.type, 'en'),
    },
    summary: {
      zh: getProjectShort(project, 'zh'),
      en: getProjectShort(project, 'en'),
    },
    role: {
      zh: t(project.role, 'zh'),
      en: t(project.role, 'en'),
    },
    targetUser: {
      zh: t(project.targetUser, 'zh'),
      en: t(project.targetUser, 'en'),
    },
    painPoint: {
      zh: t(project.painPoint, 'zh'),
      en: t(project.painPoint, 'en'),
    },
    solution: {
      zh: t(project.solution, 'zh'),
      en: t(project.solution, 'en'),
    },
    source: {
      zh: t(project.source, 'zh'),
      en: t(project.source, 'en'),
    },
    evidence: {
      zh: Array.isArray(evidenceZh) ? evidenceZh.slice(0, 4) : [evidenceZh].filter(Boolean),
      en: Array.isArray(evidenceEn) ? evidenceEn.slice(0, 4) : [evidenceEn].filter(Boolean),
    },
  };
}

function buildAgentProfileSnapshotV2() {
  const publicProjects = projects.filter(hasProjectDetailMedia);
  const representativeProjects = ['miro', 'palifood', 'momenta', 'xiaomi-cmf']
    .map((id) => projects.find((project) => project.id === id))
    .filter(Boolean)
    .map((project) => ({
      projectId: project.id,
      title: {
        zh: t(project.title, 'zh'),
        en: t(project.title, 'en'),
      },
    }));

  return {
    displayName: '林杨',
    englishName: 'Yang Lin',
    projectCount: publicProjects.length,
    categoryCount: new Set(publicProjects.map((project) => project.category).filter(Boolean)).size,
    focus: {
      zh: '工业设计、AI 交互、CMF、Web 原型与数据系统',
      en: 'industrial design, AI interaction, CMF, web prototyping, and data systems',
    },
    achievements: achievementCards.map((card) => ({
      value: card.value,
      label: {
        zh: t(card.label, 'zh'),
        en: t(card.label, 'en'),
      },
      note: {
        zh: t(card.note, 'zh'),
        en: t(card.note, 'en'),
      },
    })),
    representativeProjects,
  };
}

function buildAgentKnowledgeBaseV2() {
  const projectDocs = projects.filter(hasProjectDetailMedia).map((project) => {
    const titleZh = t(project.title, 'zh');
    const titleEn = t(project.title, 'en');
    const typeZh = t(project.type, 'zh');
    const typeEn = t(project.type, 'en');
    const summaryZh = getProjectShort(project, 'zh');
    const summaryEn = getProjectShort(project, 'en');
    const roleZh = t(project.role, 'zh');
    const roleEn = t(project.role, 'en');
    const targetUserZh = t(project.targetUser, 'zh');
    const targetUserEn = t(project.targetUser, 'en');
    const painPointZh = t(project.painPoint, 'zh');
    const painPointEn = t(project.painPoint, 'en');
    const solutionZh = t(project.solution, 'zh');
    const solutionEn = t(project.solution, 'en');
    const sourceZh = t(project.source, 'zh');
    const sourceEn = t(project.source, 'en');
    const evidenceZh = t(project.evidence, 'zh');
    const evidenceEn = t(project.evidence, 'en');

    return {
      id: `project-${project.id}`,
      kind: 'project',
      projectId: project.id,
      route: `/?project=${project.id}`,
      category: project.category || null,
      title: {
        zh: titleZh,
        en: titleEn,
      },
      content: {
        zh: [
          `${titleZh}是${typeZh || '作品集项目'}。`,
          summaryZh,
          roleZh ? `角色/能力：${roleZh}。` : '',
          targetUserZh ? `目标用户：${targetUserZh}。` : '',
          painPointZh ? `痛点：${painPointZh}。` : '',
          solutionZh ? `解决方式：${solutionZh}。` : '',
          sourceZh ? `资料来源：${sourceZh}。` : '',
          Array.isArray(evidenceZh) ? evidenceZh.join(' ') : evidenceZh,
        ]
          .filter(Boolean)
          .join(' '),
        en: [
          `${titleEn} is a ${typeEn || 'portfolio case'}.`,
          summaryEn,
          roleEn ? `Role/capability: ${roleEn}.` : '',
          targetUserEn ? `Target user: ${targetUserEn}.` : '',
          painPointEn ? `Pain point: ${painPointEn}.` : '',
          solutionEn ? `Solution: ${solutionEn}.` : '',
          sourceEn ? `Source: ${sourceEn}.` : '',
          Array.isArray(evidenceEn) ? evidenceEn.join(' ') : evidenceEn,
        ]
          .filter(Boolean)
          .join(' '),
      },
      keywords: [
        project.id,
        project.category,
        titleZh,
        titleEn,
        typeZh,
        typeEn,
        roleZh,
        roleEn,
        targetUserZh,
        targetUserEn,
        painPointZh,
        painPointEn,
        solutionZh,
        solutionEn,
        ...(agentProjectAliases[project.id] || []),
      ].filter(Boolean),
    };
  });

  const achievementDocs = achievementCards.map((card, index) => {
    const labelZh = t(card.label, 'zh');
    const labelEn = t(card.label, 'en');
    const noteZh = t(card.note, 'zh');
    const noteEn = t(card.note, 'en');

    return {
      id: `achievement-${index}`,
      kind: 'achievement',
      title: {
        zh: labelZh,
        en: labelEn,
      },
      value: card.value,
      note: {
        zh: noteZh,
        en: noteEn,
      },
      content: {
        zh: `站内成就卡「${labelZh}」记录为 ${card.value}，说明为：${noteZh}。`,
        en: `The portfolio achievement card "${labelEn}" is ${card.value}. Note: ${noteEn}.`,
      },
      keywords: [labelZh, labelEn, noteZh, noteEn, card.value, '成就', '数字', '奖项', '荣誉', '客户', '作品', '能力', 'award', 'honor', 'client', 'work', 'direction'],
    };
  });

  const profileDocs = [
    {
      id: 'profile-overview',
      kind: 'profile',
      title: {
        zh: '林杨个人定位',
        en: 'Yang Lin profile',
      },
      content: {
        zh: '林杨是一名复合型设计师，作品集围绕工业设计、AI 交互、CMF、Web 原型与数据系统展开，强调把问题、流程、原型和结果组织成可展示的证据链。',
        en: 'Yang Lin is a hybrid designer focused on industrial design, AI interaction, CMF, web prototyping, and data systems, with portfolio evidence connecting problems, process, prototypes, and outcomes.',
      },
      keywords: ['林杨', 'Yang Lin', '能力', '简历', '个人', '设计师', 'AI', 'CMF', '工业设计', 'Web'],
    },
  ];

  return [...profileDocs, ...achievementDocs, ...projectDocs];
}

const agentProjectAliases = {
  miro: ['miro', '协作', '治理', 'collaboration', 'prototype'],
  palifood: ['拍立食', '拍历史', '派历史', '食物识别', '健康反馈', 'palifood', 'pai li shi'],

  'tcm-kg': ['中医', '知识图谱', 'tcm', '药材'],
  'offer-quest': ['offer', '求职', '面试', 'job learning quest'],
  sport: ['wasteflow', 'waste flow', 'reuse agent', 'design reuse', 'ai agent', '设计复用', '方案复用', '智能体', '工业设计流程', 'rhino', 'keyshot'],
  momenta: ['momenta', '自动驾驶', '地图', 'map'],
  'cross-ripple': ['水疗', 'watsu', '复健', '训练设备', 'hydrotherapy'],
  'cup-cup': ['cup', '复合转盘', '小家电'],
  'heart-bracelet': ['小米手表', 'Xiaomi Smartwatch', 'LS11-P', 'heart-bracelet'],
  'opera-ruler': ['川剧', '画戏', '云形板', '云形画尺', '儿童', '绘画工具', '文化启蒙', 'Sichuan Opera', 'Huaxi', 'cloud-shaped drawing board'],
  'capstone-device': ['毕业设计', '水疗', '复健', '训练设备'],
  'xiaomi-cmf': ['小米', 'cmf', '骨传导', '耳机', '量产'],
  'cat-turntable': ['猫玩具', '复合转盘', '宠物', 'cat toy'],
  'smart-waste': ['便携式业务手提箱', 'portable business case', '便携', '业务', 'portable'],
  'horizontal-precision-storage': ['卧式高精度柜', '卧式柜', '固废称重', 'horizontal high-precision cabinet'],
  'vertical-precision-storage': ['立式高精度柜', '立式柜', '高精度柜', '精密暂存', '材料暂存', 'UFEI', '优废', '优费', 'precision cabinet'],
  'cmf-electronics': ['电子产品', 'cmf', '材料档案', '色板'],
  cbs5502: ['cbs5502', '耳机', '量产', '骨传导'],
  'miro-governance': ['miro governance', '系统', '治理', '协作'],
  'tcm-systems': ['中医系统', '知识图谱系统', '数据结构'],

  'food-health-model': ['食物健康', '健康模型', 'nutrition'],
};

function normalizeAgentText(value) {
  return String(value || '').trim().toLowerCase();
}

function compactAgentText(value) {
  return normalizeAgentText(value).replace(/[\s,，。?!！？/\\|:：；'"“”‘’()（）\[\]{}<>-]+/g, '');
}

function getAgentProjectSearchText(project) {
  return [
    project.id,
    project.category,
    t(project.title, 'en'),
    t(project.title, 'zh'),
    t(project.type, 'en'),
    t(project.type, 'zh'),
    t(project.summary, 'en'),
    t(project.summary, 'zh'),
    t(project.evidence, 'en'),
    t(project.evidence, 'zh'),
    t(project.source, 'en'),
    t(project.source, 'zh'),
    t(project.role, 'en'),
    t(project.role, 'zh'),
    t(project.targetUser, 'en'),
    t(project.targetUser, 'zh'),
    t(project.painPoint, 'en'),
    t(project.painPoint, 'zh'),
    t(project.solution, 'en'),
    t(project.solution, 'zh'),
    getProjectShort(project, 'en'),
    getProjectShort(project, 'zh'),
    ...(agentProjectAliases[project.id] || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

function scoreAgentProject(project, query) {
  const normalized = normalizeAgentText(query);
  const compact = compactAgentText(query);
  const titleZh = compactAgentText(t(project.title, 'zh'));
  const titleEn = compactAgentText(t(project.title, 'en'));
  const id = compactAgentText(project.id);
  const haystack = getAgentProjectSearchText(project);
  const compactHaystack = compactAgentText(haystack);
  let score = 0;

  if (compact && (compact === id || compact === titleZh || compact === titleEn)) score += 80;
  if (
    compact &&
    ((id && compact.includes(id)) ||
      (titleZh && compact.includes(titleZh)) ||
      (titleEn && compact.includes(titleEn)))
  ) {
    score += 64;
  }
  if (compact && (id.includes(compact) || titleZh.includes(compact) || titleEn.includes(compact))) score += 34;
  if (normalized && haystack.includes(normalized)) score += 18;
  if (compact && compactHaystack.includes(compact)) score += 18;

  (agentProjectAliases[project.id] || []).forEach((alias) => {
    const aliasCompact = compactAgentText(alias);
    if (!aliasCompact) return;
    if (compact.includes(aliasCompact)) score += aliasCompact.length > 2 ? 62 : 18;
    else if (aliasCompact.includes(compact)) score += aliasCompact.length > 2 ? 26 : 10;
  });

  normalized.split(/\s+/).forEach((token) => {
    if (token.length > 1 && haystack.includes(token)) score += 3;
  });

  return score;
}

function getAgentResultProjectsV2(decision, matches) {
  const ids = [];
  if (Array.isArray(decision.relatedProjectIds)) ids.push(...decision.relatedProjectIds);
  if (decision.projectId) ids.unshift(decision.projectId);
  if (!ids.length) ids.push(...matches.map(({ project }) => project.id));

  return [...new Set(ids)]
    .map((id) => projects.find((project) => project.id === id))
    .filter(Boolean)
    .slice(0, 1);
}

function AgentOrb({ lang, onOpenProject }) {
  const [open, setOpen] = useState(false);
  const [subtle, setSubtle] = useState(false);
  const [query, setQuery] = useState('');
  const [reply, setReply] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [position, setPosition] = useState(AGENT_DEFAULT_POSITION);
  const panelRef = useRef(null);
  const orbRef = useRef(null);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    x: AGENT_DEFAULT_POSITION.x,
    y: AGENT_DEFAULT_POSITION.y,
    moved: false,
  });
  const requestSeqRef = useRef(0);

  const resetAgentSession = () => {
    requestSeqRef.current += 1;
    setQuery('');
    setReply('');
    setResults([]);
    setLoading(false);
  };

  const closePanel = () => {
    resetAgentSession();
    setOpen(false);
  };

  const openPanel = () => {
    resetAgentSession();
    setOpen(true);
  };

  useEffect(() => {
    let timer = null;
    const soften = () => {
      if (open) return;
      setSubtle(true);
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => setSubtle(false), 720);
    };
    const onPointerMove = (event) => {
      if (event.buttons) soften();
    };
    window.addEventListener('scroll', soften, { passive: true });
    window.addEventListener('wheel', soften, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener('scroll', soften);
      window.removeEventListener('wheel', soften);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (panelRef.current?.contains(event.target)) return;
      if (orbRef.current?.contains(event.target)) return;
      closePanel();
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const startDrag = (event) => {
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      x: position.x,
      y: position.y,
      moved: false,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const moveDrag = (event) => {
    if (!dragRef.current.active) return;
    const nextX = Math.max(FLOATING_OFFSET, dragRef.current.x - (event.clientX - dragRef.current.startX));
    const nextY = Math.max(AGENT_DEFAULT_POSITION.y, dragRef.current.y - (event.clientY - dragRef.current.startY));
    if (Math.abs(event.clientX - dragRef.current.startX) + Math.abs(event.clientY - dragRef.current.startY) > 6) {
      dragRef.current.moved = true;
    }
    setPosition({ x: nextX, y: nextY });
  };

  const endDrag = () => {
    dragRef.current.active = false;
  };

  const openAgentProject = (projectId) => {
    requestSeqRef.current += 1;
    onOpenProject(projectId);
    setOpen(false);
    setReply('');
    setResults([]);
    setQuery('');
    setLoading(false);
  };

  const submit = async (event) => {
    event.preventDefault();
    const rawQuery = query.trim();
    if (!rawQuery) return;

    const rankedProjects = projects
      .filter(hasProjectDetailMedia)
      .map((project) => ({ project, score: scoreAgentProject(project, rawQuery) }))
      .sort((left, right) => right.score - left.score);

    const matches = rankedProjects.filter(({ score }) => score > 0).slice(0, 6);
    const candidates = rankedProjects.slice(0, 10).map(({ project, score }) => buildAgentCandidateV2(project, score));
    const requestId = requestSeqRef.current + 1;
    requestSeqRef.current = requestId;

    setLoading(true);
    setReply('');
    setResults([]);

    try {
      const decision = await requestAgentDecision({
        query: rawQuery,
        lang,
        profile: buildAgentProfileSnapshotV2(),
        candidates,
        knowledgeBase: buildAgentKnowledgeBaseV2(),
      });
      if (requestSeqRef.current !== requestId) return;

      const relatedProjects = getAgentResultProjectsV2(decision, matches);
      const primaryProject = relatedProjects[0] || null;

      if (decision.mode === 'navigate' && decision.projectId) {
        openAgentProject(decision.projectId);
        return;
      }

      let nextReply =
        decision.answer ||
        (lang === 'zh'
          ? '我已经先按站内资料理解了你的问题，下面也给你挂上最相关的项目入口。'
          : 'I interpreted the request from the portfolio data and attached the closest project entry below.');

      setReply(nextReply);
      setResults(decision.mode === 'answer_with_navigation' && primaryProject ? [primaryProject] : []);
    } catch (error) {
      if (requestSeqRef.current !== requestId) return;
      console.warn('[AgentOrb] Agent request failed, keeping UI alive with a local fallback.', error);
      const fallbackDecision = resolveAgentFallbackDecision({
        query: rawQuery,
        lang,
        profile: buildAgentProfileSnapshotV2(),
        candidates,
        knowledgeBase: buildAgentKnowledgeBaseV2(),
      });

      if (fallbackDecision.mode === 'navigate' && fallbackDecision.projectId) {
        openAgentProject(fallbackDecision.projectId);
        return;
      }

      const fallbackProjects = getAgentResultProjectsV2(fallbackDecision, matches);
      const primaryFallbackProject = fallbackProjects[0] || null;
      setReply(
        fallbackDecision.answer ||
          (lang === 'zh'
            ? '我在站内资料里还没锁定到足够准确的结果，你可以换一个项目名或关键词再试。'
            : 'I could not lock onto a confident project from the site data yet. Try another project name or keyword.')
      );
      setResults(
        fallbackDecision.mode === 'answer_with_navigation' && primaryFallbackProject
          ? [primaryFallbackProject]
          : []
      );
    } finally {
      if (requestSeqRef.current === requestId) setLoading(false);
    }
  };

  return (
    <div className={`agent-layer ${open ? 'open' : ''} ${subtle ? 'is-subtle' : ''} ${loading ? 'is-thinking' : ''}`} style={{ right: position.x, bottom: position.y }}>
      {open ? (
        <div className="agent-panel" ref={panelRef}>
          {loading ? (
            <div className="agent-thinking" role="status" aria-label={lang === 'zh' ? '正在思考' : 'Thinking'}>
              <span className="siri-loader" aria-hidden="true">
                <i />
              </span>
            </div>
          ) : reply ? (
            <div className="agent-response">
              <p>{reply}</p>
              {results[0] ? (
                <button
                  type="button"
                  className="agent-response-action"
                  onClick={() => openAgentProject(results[0].id)}
                >
                  {lang === 'zh' ? '点击进入项目页' : 'Open case page'}
                </button>
              ) : null}
            </div>
          ) : null}
          <form onSubmit={submit} className="agent-search">
            <Search size={15} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={lang === 'zh' ? '搜索项目、能力、问题...' : 'Ask about a project, skill, or case...'}
            />
            <button type="submit" aria-label="Send" disabled={loading}>
              <Send size={15} />
            </button>
          </form>
        </div>
      ) : null}
      <button
        className="agent-orb"
        ref={orbRef}
        type="button"
        onClick={() => {
          if (!dragRef.current.moved) {
            if (open) closePanel();
            else openPanel();
          }
        }}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        aria-label={lang === 'zh' ? '作品集 Agent' : 'Portfolio search assistant'}
      >
        <Bot className="agent-orb-icon" size={32} strokeWidth={2.1} aria-hidden="true" />
      </button>
    </div>
  );
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

function EmailCopyButton() {
  const [copied, setCopied] = useState(false);
  const [pressed, setPressed] = useState(false);
  const timersRef = useRef({ copied: null, pressed: null, reveal: null });

  useEffect(() => {
    return () => {
      window.clearTimeout(timersRef.current.copied);
      window.clearTimeout(timersRef.current.pressed);
      window.clearTimeout(timersRef.current.reveal);
    };
  }, []);

  const copyEmail = async () => {
    window.clearTimeout(timersRef.current.copied);
    window.clearTimeout(timersRef.current.pressed);
    window.clearTimeout(timersRef.current.reveal);
    setPressed(true);
    timersRef.current.pressed = window.setTimeout(() => setPressed(false), 120);

    if (copied) {
      timersRef.current.copied = window.setTimeout(() => setCopied(false), 1040);
    } else {
      setCopied(false);
      timersRef.current.reveal = window.setTimeout(() => {
        setCopied(true);
        timersRef.current.copied = window.setTimeout(() => setCopied(false), 1040);
      }, 46);
    }

    try {
      await copyTextToClipboard(CONTACT_EMAIL);
    } catch (error) {
      console.warn('[EmailCopyButton] Clipboard copy failed.', error);
    }
  };

  return (
    <div className="email-copy-layer" aria-live="polite">
      <button
        className={`email-copy-button ${copied ? 'is-copied' : ''} ${pressed ? 'is-pressed' : ''}`}
        type="button"
        onClick={copyEmail}
        aria-label={`Copy email address ${CONTACT_EMAIL}`}
      >
        <span className="email-copy-label">EMAIL COPIED</span>
        <Mail className="email-copy-icon" size={32} strokeWidth={2.15} aria-hidden="true" />
      </button>
    </div>
  );
}
createRoot(document.getElementById('root')).render(<App />);
