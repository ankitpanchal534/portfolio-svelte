import type { RequestHandler } from './$types';
import {
	CERTIFICATIONS,
	EXPERIENCES,
	PROFILE,
	PROJECTS,
	SITE_URL,
	SKILL_GROUPS
} from '$lib/data/portfolio';

export const prerender = true;

export const GET: RequestHandler = () => {
	const resume = {
		$schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
		basics: {
			name: PROFILE.name,
			label: PROFILE.headline,
			email: PROFILE.email,
			url: SITE_URL,
			summary: PROFILE.aboutParagraphs.join(' '),
			location: {
				countryCode: 'IN',
				region: PROFILE.location
			},
			profiles: [
				{
					network: 'LinkedIn',
					username: 'ankit-panchal534',
					url: PROFILE.linkedinUrl
				},
				{
					network: 'GitHub',
					username: 'ankitpanchal534',
					url: PROFILE.githubUrl
				},
				{
					network: 'Credly',
					username: 'ankit-panchal534',
					url: PROFILE.credlyUrl
				},
				{
					network: 'Topmate',
					username: 'ankit_panchal',
					url: PROFILE.topmateUrl
				}
			]
		},
		work: EXPERIENCES.map((exp) => ({
			name: exp.company,
			position: exp.badge ? `${exp.role} (${exp.badge})` : exp.role,
			...(exp.isoStart ? { startDate: exp.isoStart } : {}),
			...(exp.isoEnd ? { endDate: exp.isoEnd } : {}),
			summary: exp.summary,
			highlights: exp.highlights
		})),
		education: [
			{
				institution: PROFILE.education.institution,
				studyType: 'Bachelor of Technology',
				area: 'Computer Science & Engineering',
				endDate: PROFILE.education.graduationYear
			}
		],
		projects: PROJECTS.filter((p) => p.featured).map((project) => ({
			name: project.title,
			description: project.summary,
			keywords: project.tags,
			url: project.url
		})),
		skills: SKILL_GROUPS.map((group) => ({
			name: group.title,
			level: group.maturity,
			keywords: group.items
		})),
		certificates: CERTIFICATIONS.filter((c) => c.status === 'earned').map((cert) => ({
			name: cert.name,
			issuer: cert.issuer,
			...(cert.issueDate ? { date: cert.issueDate } : {}),
			...(cert.credentialUrl ? { url: cert.credentialUrl } : {})
		})),
		meta: {
			canonical: `${SITE_URL}/resume.json`,
			targetRoles: PROFILE.targetDirection,
			cvUrl: PROFILE.cvUrl,
			relocation: 'Open to Worldwide Relocation'
		}
	};

	return new Response(JSON.stringify(resume, null, 2), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
