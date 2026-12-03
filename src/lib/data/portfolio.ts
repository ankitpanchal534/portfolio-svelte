import rawCredlyCertifications from './certifications.json';
import rawRootCertifications from '../../../certifications.json';

export type MaturityLevel =
	| 'Proven Core'
	| 'Certified & Building'
	| 'Building'
	| 'Developing Expertise'
	| 'Exploring';

export interface StrengthItem {
	title: string;
	detail: string;
}

export interface AgenticPillar {
	id: string;
	step: string;
	title: string;
	status: MaturityLevel;
	summary: string;
	topics: string[];
}

export interface ExperienceItem {
	id: string;
	company: string;
	role: string;
	badge?: string;
	location?: string;
	period: string;
	isoStart?: string;
	isoEnd?: string;
	isCurrent?: boolean;
	summary: string;
	highlights: string[];
	stack: string[];
}

export interface ProjectItem {
	id: string;
	title: string;
	kind: 'open-source' | 'personal';
	category: string;
	date?: string;
	summary: string;
	url: string;
	repoUrl?: string;
	linkLabel?: string;
	tags: string[];
	featured: boolean;
}

export interface SkillGroup {
	id: string;
	shortLabel: string;
	title: string;
	maturity: MaturityLevel;
	description: string;
	items: string[];
}

export type CertificationStatus = 'earned' | 'course' | 'learning-path' | 'in-progress';

export interface CertificationItem {
	name: string;
	issuer: string;
	highlight?: boolean;
	issueDate?: string;
	expiryDate?: string;
	credentialId?: string;
	credentialUrl?: string;
	status: CertificationStatus;
	badgeAsset?: string;
	description?: string;
	skills?: string[];
	verified?: boolean;
	importanceRank?: number;
}

export interface TopmateOffering {
	title: string;
	detail: string;
}

interface RootCertificationRaw {
	badge_name: string;
	badge_description?: string;
	issuer_name: string;
	highlight?: boolean;
	issued_at_date?: string | null;
	expires_at_date?: string | null;
	badge_url?: string | null;
	badge_id?: string | null;
	image_url?: string | null;
	verification_status?: { verified?: boolean };
	skills?: Array<{ name: string }>;
	tags?: Array<{ name: string }>;
}

const CERTIFICATION_OVERRIDES: Record<string, { rank: number; description: string }> = {
	'Claude Certified Associate - Foundations': {
		rank: 1,
		description:
			'Proctored Anthropic certification validating practical mastery of Claude model selection, prompt engineering, and output evaluation.\nApplies Claude Projects and workflow integration patterns with Responsible AI practices for reliable delivery.'
	},
	'Agentic AI Certified Foundations Associate': {
		rank: 2,
		description:
			'First-principles certification covering end-to-end AI agent construction using LangChain, OpenAI Agents SDK, and real MCP servers.\nCovers production deployment patterns with OCI Enterprise AI Agents and Agentic AI in Oracle AI Database.'
	},
	'Microsoft Applied Skills: Develop an agent with integrated tools': {
		rank: 3,
		description:
			'Scenario-based Microsoft interactive lab credential validating hands-on ability to create and configure AI agents using the Microsoft Foundry SDK.\nCovers integrating built-in agent toolsets and developing custom tools for task-executing agent workflows.'
	},
	'Oracle Fusion AI Agent Studio Certified Foundations Associate - Rel 26-2': {
		rank: 4,
		description:
			'Validates understanding of AI Agents, Workflow Agents, and Agentic Applications in Oracle AI Agent Studio (Rel 26-2).\nCovers pro-code vs. no-code agent design, prebuilt templates, security, governance, and human-in-the-loop controls.'
	},
	'Oracle Fusion AI Agent Studio Certified Foundations Associate - Rel 1': {
		rank: 5,
		description:
			'Focuses on configuring, customizing, testing, and monitoring out-of-the-box AI agents inside Oracle Fusion AI Agent Studio.\nDemonstrates applied knowledge of agent security, authentication, personalization, and deployment workflows.'
	},
	'Academy Accreditation - Generative AI Fundamentals': {
		rank: 6,
		description:
			'Verified Databricks Academy accreditation validating core Generative AI concepts, LLM capabilities, and enterprise applications.\nDemonstrates foundational fluency across modern GenAI tooling, evaluation criteria, and responsible usage.'
	},
	'AI Agents Fundamentals': {
		rank: 7,
		description:
			'Earned through the Hugging Face AI Agents course covering core agent architectures, tool calling, and reasoning loops.\nValidates hands-on understanding of building autonomous, tool-augmented LLM workflows.'
	},
	'Industry Proficiency Foundation: Energy, Resources & Industrials': {
		rank: 8,
		description:
			'Recognizes 1,000+ hours of sector experience and 20+ hours of learning across Energy, Resources & Industrials.\nCovers industry business metrics, capital structures, competitive positioning, and enterprise technology trends.'
	}
};

function normalizeRootCertifications(items: RootCertificationRaw[]): CertificationItem[] {
	return items.map((item) => {
		const skillNames = (item.skills ?? []).map((s) => s.name).filter(Boolean);
		const tagNames = (item.tags ?? []).map((t) => t.name).filter(Boolean);
		const combinedSkills = Array.from(new Set([...skillNames, ...tagNames]));
		const override = CERTIFICATION_OVERRIDES[item.badge_name];

		return {
			name: item.badge_name,
			issuer: item.issuer_name,
			highlight: item.highlight ?? false,
			issueDate: item.issued_at_date ?? undefined,
			expiryDate: item.expires_at_date ?? undefined,
			credentialId: item.badge_id ?? undefined,
			credentialUrl: item.badge_url ?? undefined,
			status: 'earned',
			badgeAsset: item.image_url ?? undefined,
			description: override?.description ?? item.badge_description ?? undefined,
			skills: combinedSkills.length > 0 ? combinedSkills : undefined,
			verified: item.verification_status?.verified ?? true,
			importanceRank: override?.rank ?? 99
		};
	});
}

export const SITE_URL = 'https://ankit-panchal.vercel.app';

export const PROFILE = {
	name: 'Ankit Kumar',
	headline: 'Software Engineer | Agentic AI Engineer',
	supportingLine:
		'Software Engineer II building large-scale React, TypeScript, and Microfrontend applications — now engineering with the Claude ecosystem, Model Context Protocol (MCP), and agentic workflows.',
	seoTitle: 'Ankit Kumar — Software Engineer & Agentic AI Engineer',
	seoDescription:
		'Ankit Kumar is a Software Engineer II at Deloitte and certified in Anthropic Claude, Oracle Agentic AI, Databricks Generative AI, and Hugging Face AI Agents, building enterprise React/TypeScript Microfrontends and Agentic AI workflows.',
	currentRole: 'Software Engineer II',
	currentOrganization: 'Deloitte',
	location: 'India',
	email: 'ankitpanchal534@gmail.com',
	cvUrl: 'https://drive.google.com/file/d/10dcUzwyYxb7yD5oPXVnPKAADKuphdFMj/view?usp=sharing',
	githubUrl: 'https://github.com/ankitpanchal534',
	linkedinUrl: 'https://linkedin.com/in/ankit-panchal534',
	credlyUrl: 'https://www.credly.com/users/ankit-panchal534',
	topmateUrl: 'https://topmate.io/ankit_panchal',
	instagramUrl: 'https://instagram.com/__ankit.panchal',
	education: {
		degree: 'Bachelor of Technology (Computer Science & Engineering)',
		institution: 'Mansarovar Global University',
		graduationYear: '2023'
	},
	targetDirection: [
		'Agentic AI Engineer',
		'Software Engineer II (Frontend / Product)',
		'Claude Ecosystem & MCP Integrations',
		'Microfrontends & React / TypeScript Architecture',
		'AI-Powered Application Development'
	],
	aboutParagraphs: [
		'I am a Software Engineer II with 4+ years of experience building enterprise financial platforms, multi-tenant SaaS products, and high-performance frontend architectures using React, TypeScript, Next.js, Svelte, and Microfrontends.',
		'Currently at Deloitte, I lead frontend delivery across three enterprise products in the Energy & Retail practice — building 50+ production screens, 50+ shared React components, and integrating 200+ REST APIs with Microsoft SSO and TanStack Query.',
		'Previously, I led frontend development at Orufy Technologies (building a React Flow chatbot builder, dynamic booking platform, and Storybook library) and served as Founding Frontend Developer at FlatHalt Technologies, owning a multi-tenant rental platform from greenfield setup to production.',
		'Certified across Anthropic Claude Foundations, Oracle Agentic AI & AI Agent Studio, Databricks Generative AI, and Hugging Face AI Agents, I am focused on Agentic AI Engineering — combining software architecture rigor with MCP, tool-using agents, and structured workflows.'
	]
} as const;

export const TOPMATE_INFO = {
	url: 'https://topmate.io/ankit_panchal',
	headline: '1:1 Mentorship & Mock Interviews on Topmate',
	summary:
		'Available on Topmate for frontend engineering discussions, mock interviews for freshers and experienced developers, and career guidance.',
	offerings: [
		{ title: 'Frontend Discussion', detail: '1:1 architecture, React/TypeScript & career session' },
		{ title: 'Frontend Mock Interviews', detail: 'Practice interviews for freshers & experienced devs' },
		{ title: 'Ask Me Anything', detail: 'Async Q&A on frontend growth & interview prep' }
	] satisfies TopmateOffering[]
};

export const STRENGTHS: StrengthItem[] = [
	{
		title: 'Enterprise & Microfrontend Delivery',
		detail: '50+ production screens, 50+ reusable components, and 200+ REST APIs at Deloitte.'
	},
	{
		title: 'Founding & Team Ownership',
		detail:
			'Founding frontend owner at FlatHalt (5,000+ users) and frontend lead & mentor across Orufy and Deloitte.'
	},
	{
		title: 'Open-Source Maintainership',
		detail: 'Creator & maintainer of Reactuals — 55+ reusable TypeScript React hooks with Docusaurus docs.'
	},
	{
		title: 'Certified Agentic AI Builder',
		detail:
			'Credentials across Anthropic Claude, Oracle Agentic AI, Databricks GenAI, and Hugging Face AI Agents.'
	}
];

export const AGENTIC_AI_DIRECTION = {
	heading: 'Agentic AI Engineering — Architecture & Focus',
	paragraphs: [
		'I focus on software where AI models go beyond single-turn text generation: systems that reason over scoped context, call verified tools via Model Context Protocol (MCP), follow structured workflows, and integrate cleanly with production UIs.',
		'Backed by certifications from Anthropic, Oracle, Databricks, and Hugging Face alongside years of product engineering, I design reliable, human-centered AI workflows grounded in strong application architecture.'
	],
	pillars: [
		{
			id: 'context-prompts',
			step: '01',
			title: 'Claude, GenAI & Prompt Engineering',
			status: 'Certified & Building',
			summary:
				'Applying model selection, Claude Projects, structured outputs, and systematic output evaluation to produce predictable behavior.',
			topics: ['Claude API & Projects', 'Prompt Engineering', 'Model Selection', 'Output Evaluation']
		},
		{
			id: 'mcp-tools',
			step: '02',
			title: 'Model Context Protocol (MCP) & Tool Use',
			status: 'Building',
			summary:
				'Designing typed MCP servers, tools, and prompts so agents can safely query context and execute grounded actions across systems.',
			topics: ['MCP Servers & Tools', 'Tool Integration', 'Responsible AI']
		},
		{
			id: 'orchestration',
			step: '03',
			title: 'Agent Workflows & Frameworks',
			status: 'Certified & Building',
			summary:
				'Building multi-step agent workflows using LangChain, OpenAI Agents SDK, Smolagents, and Oracle AI Agent Studio patterns.',
			topics: ['LangChain', 'OpenAI Agents SDK', 'Smolagents', 'Oracle AI Agent Studio']
		},
		{
			id: 'reliability',
			step: '04',
			title: 'AI Application Architecture',
			status: 'Developing Expertise',
			summary:
				'Bridging Python/TypeScript backends, streaming React/Svelte interfaces, security, governance, and workflow evaluation.',
			topics: ['AI App Architecture', 'Governance & Security', 'Evaluation & Guardrails']
		}
	] satisfies AgenticPillar[]
};

export const EXPERIENCES: ExperienceItem[] = [
	{
		id: 'deloitte',
		company: 'Deloitte',
		role: 'Software Engineer II',
		badge: 'Energy & Retail Practice',
		period: 'Apr 2025 – Present',
		isoStart: '2025-04',
		isCurrent: true,
		summary:
			'Leading frontend development across three enterprise products (ROI Calculator, Value Tracking, and Strategy & Value Mapper) in Deloitte’s Energy & Retail Industry practice.',
		highlights: [
			'Designed and developed a financial planning platform supporting dynamic investment modeling with real-time ROI, NPV, IRR, payback period, project cost, and projected benefit calculations using React, TypeScript, Redux, TanStack Query, and Recharts.',
			'Developed 50+ production screens and 50+ reusable React components within a Microfrontend architecture, establishing a shared UI foundation across multiple enterprise applications.',
			'Integrated 200+ REST APIs while implementing Microsoft SSO, JWT authentication, cookie-based authorization, and efficient async data management with TanStack Query.',
			'Improved maintainability and performance through reusable component patterns, route-level code splitting, lazy loading, virtualization, React.memo, useMemo, useCallback, and systematic refactoring.',
			'Mentored 3 frontend engineers, reviewed pull requests, and contributed to engineering standards across applications supporting 500+ business users.'
		],
		stack: ['React', 'TypeScript', 'Microfrontends', 'Redux', 'TanStack Query', 'Recharts', 'Microsoft SSO']
	},
	{
		id: 'orufy-technologies',
		company: 'Orufy Technologies',
		role: 'Software Engineer II - Frontend',
		period: 'Jul 2024 – Mar 2025',
		isoStart: '2024-07',
		isoEnd: '2025-03',
		summary:
			'Led frontend development across multiple SaaS products using React and TypeScript, collaborating directly with founders, designers, and backend engineers.',
		highlights: [
			'Built a drag-and-drop chatbot journey builder using React Flow, enabling non-technical users to configure complex conversational workflows visually.',
			'Developed a configurable booking platform with dynamic forms, conditional workflows, and real-time previews for customizable business onboarding.',
			'Introduced Storybook and established a shared component library, improving design consistency and reducing duplicate frontend implementation.',
			'Optimized frontend performance through code splitting, tree shaking, lazy loading, and bundle optimization techniques.',
			'Mentored frontend developers through pull request reviews, architecture discussions, and engineering best practices.'
		],
		stack: ['React', 'TypeScript', 'React Flow', 'Storybook', 'Vite', 'Tailwind CSS', 'Turborepo']
	},
	{
		id: 'flathalt-technologies',
		company: 'FlatHalt Technologies',
		role: 'Frontend Engineer',
		badge: 'Founding Frontend Developer',
		period: 'Nov 2023 – Jun 2024',
		isoStart: '2023-11',
		isoEnd: '2024-06',
		summary:
			'Founding frontend developer with complete ownership of frontend products — architecting and building a multi-tenant property rental platform and its enterprise admin panel from greenfield setup to production.',
		highlights: [
			'Handled the complete frontend lifecycle from architecture and greenfield setup through production release as the sole frontend owner.',
			'Designed scalable state management, tenant-isolated routing, and high-performance UI components using React and TypeScript, supporting 5,000+ active users with zero cross-tenant state pollution.',
			'Spearheaded performance optimization and component design standards, reducing initial page load times and streamlining UI maintenance across complex administrative dashboards.'
		],
		stack: ['React', 'TypeScript', 'Multi-Tenant Architecture', 'State Management', 'Performance']
	},
	{
		id: 'shorea-softech',
		company: 'Shorea Softtech',
		role: 'Frontend Engineer',
		period: 'Jan 2022 – Oct 2023',
		isoStart: '2022-01',
		isoEnd: '2023-10',
		summary:
			'Built mobile-first e-commerce web platforms, real-time analytics dashboards, and customer-facing React Native mobile features.',
		highlights: [
			'Developed a mobile-first e-commerce platform processing 10,000+ monthly orders with a strong focus on responsive UI, SEO, and performance.',
			'Built interactive analytics dashboards using React and Chart.js, enabling Sales and Finance teams to monitor business KPIs through real-time visualizations.',
			'Contributed to a React Native application used by 50,000+ users by delivering customer-facing features including Refer & Earn and Digital Wallet.'
		],
		stack: ['React', 'React Native', 'Chart.js', 'JavaScript', 'SEO', 'Responsive UI']
	}
];

export const OPEN_SOURCE_PROJECTS: ProjectItem[] = [
	{
		id: 'reactuals',
		title: 'Reactuals',
		kind: 'open-source',
		category: 'Creator & Maintainer',
		summary:
			'Open-source React utility library providing 55+ reusable TypeScript hooks for state persistence, browser APIs, local storage, and frontend productivity, backed by Docusaurus documentation and interactive examples.',
		url: 'https://reactuals.vercel.app/',
		repoUrl: 'https://github.com/reactuals/reactuals',
		linkLabel: 'Visit Reactuals Docs',
		tags: ['TypeScript', 'React Hooks', 'Open Source', 'Docusaurus'],
		featured: true
	}
];

export const PERSONAL_PROJECTS: ProjectItem[] = [
	{
		id: 'ai4me',
		title: 'Ai4me — Generate & Send Email',
		kind: 'personal',
		category: 'AI App',
		date: 'Nov 2024',
		summary:
			'AI-powered platform built to help users craft personalized resumes and cover letters using AI models with a focus on privacy and clean workflow speed.',
		url: 'https://ai4me.in',
		linkLabel: 'Visit Ai4me',
		tags: ['AI Models', 'React', 'Tailwind CSS', 'Vite'],
		featured: true
	},
	{
		id: 'fun-mail',
		title: 'Fun Mail',
		kind: 'personal',
		category: 'Web App',
		date: 'Nov 2024',
		summary:
			'Instant disposable email service built with Next.js and Mail.tm API for quick, spam-free temporary inbox management.',
		url: 'https://fun-mail.vercel.app/',
		linkLabel: 'Visit Fun Mail',
		tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Mail.tm API'],
		featured: true
	},
	{
		id: 'vibrant-post',
		title: 'The Vibrant Post',
		kind: 'personal',
		category: 'Web App',
		date: 'Oct 2024',
		summary:
			'Minimalist news reader aggregating curated articles from BBC and The New York Times via a Puppeteer-powered Next.js pipeline.',
		url: 'https://the-vibrant-post.vercel.app',
		linkLabel: 'Visit The Vibrant Post',
		tags: ['Next.js', 'TypeScript', 'Puppeteer', 'Tailwind CSS'],
		featured: true
	},
	{
		id: 'form-builder',
		title: 'Dynamic Form Builder',
		kind: 'personal',
		category: 'Tooling',
		date: 'Oct 2023',
		summary:
			'Interactive form generator enabling users to compose customizable forms with real-time previews and LocalStorage persistence.',
		url: 'https://dynamic-form-generator-six.vercel.app/',
		linkLabel: 'Visit Form Builder',
		tags: ['Next.js', 'Material UI', 'LocalStorage', 'CSS'],
		featured: true
	},
	{
		id: 'dnd-board',
		title: 'Drag & Drop Board',
		kind: 'personal',
		category: 'UI App',
		date: 'Jul 2023',
		summary:
			'Kanban task management board inspired by Asana with column-to-column drag-and-drop interactions built with React DnD and Material UI.',
		url: 'https://assignment-mercor-frontend.vercel.app/',
		linkLabel: 'Visit Task Board',
		tags: ['React', 'React DnD', 'Material UI'],
		featured: true
	}
];

export const PROJECTS: ProjectItem[] = [...OPEN_SOURCE_PROJECTS, ...PERSONAL_PROJECTS];

export const SKILL_GROUPS: SkillGroup[] = [
	{
		id: 'agentic-ai',
		shortLabel: 'Agentic AI',
		title: 'Agentic AI, GenAI & Agent Frameworks',
		maturity: 'Certified & Building',
		description:
			'Certified across Anthropic Claude, Oracle Agentic AI, Databricks GenAI, and Hugging Face AI Agents.',
		items: [
			'Claude Ecosystem & API',
			'Claude Projects',
			'Microsoft Foundry SDK',
			'Model Context Protocol (MCP)',
			'LangChain',
			'OpenAI Agents SDK',
			'Smolagents',
			'Oracle AI Agent Studio',
			'Hugging Face AI Agents',
			'Prompt Engineering',
			'Output Evaluation',
			'Model Selection',
			'Responsible AI'
		]
	},
	{
		id: 'frontend-languages',
		shortLabel: 'Frontend & UI',
		title: 'Languages, Frontend & Design Systems',
		maturity: 'Proven Core',
		description: 'Core languages and component ecosystems used across enterprise and SaaS delivery.',
		items: [
			'JavaScript (ES6+)',
			'TypeScript',
			'Python',
			'React',
			'Next.js',
			'Svelte / SvelteKit',
			'HTML5',
			'CSS3',
			'Tailwind CSS',
			'Material UI',
			'Radix UI',
			'shadcn/ui'
		]
	},
	{
		id: 'state-routing',
		shortLabel: 'State & Routing',
		title: 'State Management & Routing',
		maturity: 'Proven Core',
		description: 'Async server state, tenant-isolated navigation, and complex client-side workflows.',
		items: [
			'Redux',
			'TanStack Query',
			'TanStack Router',
			'React Router',
			'Next.js App Router',
			'React Flow'
		]
	},
	{
		id: 'engineering',
		shortLabel: 'Architecture',
		title: 'Engineering, Performance & Architecture',
		maturity: 'Proven Core',
		description: 'Microfrontend scale, bundle optimization, accessibility, and search discoverability.',
		items: [
			'Microfrontends',
			'Component Libraries',
			'Performance Optimization',
			'Code Splitting & Lazy Loading',
			'Virtualization',
			'SEO & Structured Data',
			'System Design'
		]
	},
	{
		id: 'tools-workflow',
		shortLabel: 'Tools & CI/CD',
		title: 'Build Tooling, Docs & Delivery',
		maturity: 'Proven Core',
		description: 'Monorepos, component documentation, design collaboration, and automated delivery.',
		items: ['Git', 'Vite', 'Webpack', 'Turborepo', 'Storybook', 'Docusaurus', 'Figma', 'CI/CD']
	}
];

const credlyCerts: CertificationItem[] = (
	Array.isArray(rawCredlyCertifications) ? (rawCredlyCertifications as CertificationItem[]) : []
).map((cert) => {
	const override = CERTIFICATION_OVERRIDES[cert.name];
	return {
		...cert,
		description: override?.description ?? cert.description,
		importanceRank: override?.rank ?? 99
	};
});

const rootCerts: CertificationItem[] = Array.isArray(rawRootCertifications)
	? normalizeRootCertifications(rawRootCertifications as RootCertificationRaw[])
	: [];

const seenKeys = new Set<string>();
export const CERTIFICATIONS: CertificationItem[] = [...rootCerts, ...credlyCerts]
	.filter((cert) => {
		const key = (cert.credentialUrl ?? cert.name).toLowerCase();
		if (seenKeys.has(key)) return false;
		seenKeys.add(key);
		return true;
	})
	.sort((a, b) => (a.importanceRank ?? 99) - (b.importanceRank ?? 99));
