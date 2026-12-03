import type { RequestHandler } from './$types';
import {
	AGENTIC_AI_DIRECTION,
	CERTIFICATIONS,
	EXPERIENCES,
	OPEN_SOURCE_PROJECTS,
	PERSONAL_PROJECTS,
	PROFILE,
	SITE_URL,
	SKILL_GROUPS,
	TOPMATE_INFO
} from '$lib/data/portfolio';

export const prerender = true;

export const GET: RequestHandler = () => {
	const lines: string[] = [
		`# ${PROFILE.name}`,
		'',
		`> ${PROFILE.headline}`,
		'',
		`${PROFILE.supportingLine}`,
		'',
		'## Identity & Availability',
		`- Name: ${PROFILE.name}`,
		`- Current Role: ${PROFILE.currentRole} at ${PROFILE.currentOrganization}`,
		`- Location & Mobility: ${PROFILE.location}`,
		`- Education: ${PROFILE.education.degree}, ${PROFILE.education.institution} (${PROFILE.education.graduationYear})`,
		`- Target Roles: ${PROFILE.targetDirection.join(', ')}`,
		'',
		'## Machine-Readable Endpoints',
		`- [Full Dossier](${SITE_URL}/llms-full.txt): Complete plain-text engineering profile, experience bullets, Credly credentials, and project archive.`,
		`- [JSON Resume](${SITE_URL}/resume.json): Structured JSON Resume schema for ATS parsers and recruiting agents.`,
		`- [Portfolio Home](${SITE_URL}/): Interactive web portfolio.`,
		'',
		'## Professional Experience (Summary)',
		...EXPERIENCES.map(
			(exp) =>
				`- **${exp.role}**${exp.badge ? ` (${exp.badge})` : ''} at **${exp.company}** (${exp.period}): ${exp.summary}`
		),
		'',
		'## Agentic AI Engineering Focus',
		...AGENTIC_AI_DIRECTION.pillars.map(
			(pillar) => `- **${pillar.title}** [${pillar.status}]: ${pillar.summary}`
		),
		'',
		'## Open-Source Project',
		...OPEN_SOURCE_PROJECTS.map(
			(project) =>
				`- **${project.title}** (${project.url}${project.repoUrl ? ` | Repo: ${project.repoUrl}` : ''}): ${project.summary}`
		),
		'',
		'## Personal Projects',
		...PERSONAL_PROJECTS.map((project) => `- **${project.title}** (${project.url}): ${project.summary}`),
		'',
		'## Technical Capabilities',
		...SKILL_GROUPS.map(
			(group) => `- **${group.title}** (${group.maturity}): ${group.items.join(', ')}`
		),
		'',
		'## Verified Certifications & Credly Badges',
		`- Credly Profile: ${PROFILE.credlyUrl}`,
		...CERTIFICATIONS.map(
			(cert) =>
				`- **${cert.name}** — ${cert.issuer}${cert.issueDate ? ` (${cert.issueDate})` : ''}${cert.credentialUrl ? ` | ${cert.credentialUrl}` : ''}`
		),
		'',
		'## Mentorship & Contact',
		`- Email: ${PROFILE.email}`,
		`- LinkedIn: ${PROFILE.linkedinUrl}`,
		`- GitHub: ${PROFILE.githubUrl}`,
		`- Topmate (1:1 Frontend Discussion & Mock Interviews): ${TOPMATE_INFO.url}`,
		`- Resume / CV: ${PROFILE.cvUrl}`
	];

	return new Response(lines.join('\n'), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
