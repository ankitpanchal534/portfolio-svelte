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
	STRENGTHS,
	TOPMATE_INFO
} from '$lib/data/portfolio';

export const prerender = true;

export const GET: RequestHandler = () => {
	const sections: string[] = [
		`# ${PROFILE.name} — Full Engineering & Agentic AI Dossier`,
		'',
		`Canonical URL: ${SITE_URL}/`,
		`JSON Resume: ${SITE_URL}/resume.json`,
		`Headline: ${PROFILE.headline}`,
		`Location & Mobility: ${PROFILE.location}`,
		`Current Role: ${PROFILE.currentRole} at ${PROFILE.currentOrganization}`,
		`Education: ${PROFILE.education.degree} — ${PROFILE.education.institution} (${PROFILE.education.graduationYear})`,
		`Email: ${PROFILE.email}`,
		`LinkedIn: ${PROFILE.linkedinUrl}`,
		`GitHub: ${PROFILE.githubUrl}`,
		`Credly: ${PROFILE.credlyUrl}`,
		`Topmate: ${TOPMATE_INFO.url}`,
		`Resume / CV: ${PROFILE.cvUrl}`,
		'',
		'## Professional Summary',
		...PROFILE.aboutParagraphs.map((p) => `${p}\n`),
		'## Engineering & Leadership Highlights',
		...STRENGTHS.map((s) => `- **${s.title}**: ${s.detail}`),
		'',
		`## ${AGENTIC_AI_DIRECTION.heading}`,
		...AGENTIC_AI_DIRECTION.paragraphs.map((p) => `${p}\n`),
		'### Focus Pillars',
		...AGENTIC_AI_DIRECTION.pillars.map(
			(pillar) =>
				`- **${pillar.title}** (${pillar.status}): ${pillar.summary} [Topics: ${pillar.topics.join(', ')}]`
		),
		'',
		'## Work Experience',
		...EXPERIENCES.flatMap((exp) => [
			`### ${exp.role}${exp.badge ? ` (${exp.badge})` : ''} — ${exp.company}`,
			`Period: ${exp.period}`,
			exp.summary,
			...exp.highlights.map((h) => `- ${h}`),
			`Stack: ${exp.stack.join(', ')}`,
			''
		]),
		'## Open-Source Project',
		...OPEN_SOURCE_PROJECTS.flatMap((project) => [
			`### ${project.title}`,
			`Category: ${project.category}${project.date ? ` | Date: ${project.date}` : ''}`,
			`URL: ${project.url}`,
			...(project.repoUrl ? [`Repository: ${project.repoUrl}`] : []),
			project.summary,
			`Tags: ${project.tags.join(', ')}`,
			''
		]),
		'## Personal Projects',
		...PERSONAL_PROJECTS.flatMap((project) => [
			`### ${project.title}`,
			`Category: ${project.category}${project.date ? ` | Date: ${project.date}` : ''}`,
			`URL: ${project.url}`,
			project.summary,
			`Tags: ${project.tags.join(', ')}`,
			''
		]),
		'## Technical Skills',
		...SKILL_GROUPS.flatMap((group) => [
			`### ${group.title} (${group.maturity})`,
			group.description,
			`Skills: ${group.items.join(', ')}`,
			''
		]),
		'## Certifications & Credly Badges',
		`Credly Profile: ${PROFILE.credlyUrl}`,
		...CERTIFICATIONS.map(
			(cert) =>
				`- ${cert.name} | Issuer: ${cert.issuer} | Status: ${cert.status}${cert.issueDate ? ` | Issued: ${cert.issueDate}` : ''}${cert.expiryDate ? ` | Expires: ${cert.expiryDate}` : ''}${cert.credentialId ? ` | ID: ${cert.credentialId}` : ''}${cert.credentialUrl ? ` | Verify: ${cert.credentialUrl}` : ''}${cert.skills?.length ? ` | Skills: ${cert.skills.join(', ')}` : ''}`
		),
		'',
		'## Mentorship & Community (Topmate)',
		`${TOPMATE_INFO.headline}: ${TOPMATE_INFO.summary}`,
		...TOPMATE_INFO.offerings.map((o) => `- ${o.title}: ${o.detail}`),
		`Profile: ${TOPMATE_INFO.url}`
	];

	return new Response(sections.join('\n'), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
