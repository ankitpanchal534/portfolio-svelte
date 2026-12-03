import {
	AGENTIC_AI_DIRECTION,
	CERTIFICATIONS,
	EXPERIENCES,
	PROFILE,
	PROJECTS,
	SITE_URL,
	SKILL_GROUPS
} from '$lib/data/portfolio';

export function buildStructuredData(): Record<string, unknown> {
	const knowsAbout = Array.from(
		new Set([
			...PROFILE.targetDirection,
			...SKILL_GROUPS.flatMap((group) => group.items),
			...CERTIFICATIONS.flatMap((cert) => cert.skills ?? [])
		])
	);

	const credentials = CERTIFICATIONS.filter((cert) => cert.status === 'earned').map((cert) => ({
		'@type': 'EducationalOccupationalCredential',
		name: cert.name,
		credentialCategory: 'certificate',
		recognizedBy: {
			'@type': 'Organization',
			name: cert.issuer
		},
		...(cert.issueDate ? { dateCreated: cert.issueDate } : {}),
		...(cert.expiryDate ? { expires: cert.expiryDate } : {}),
		...(cert.credentialId ? { identifier: cert.credentialId } : {}),
		...(cert.credentialUrl ? { url: cert.credentialUrl } : {})
	}));

	const personNode: Record<string, unknown> = {
		'@type': 'Person',
		'@id': `${SITE_URL}/#person`,
		name: PROFILE.name,
		url: SITE_URL,
		email: `mailto:${PROFILE.email}`,
		jobTitle: 'Software Engineer II & Agentic AI Engineer',
		description: PROFILE.seoDescription,
		address: {
			'@type': 'PostalAddress',
			addressCountry: 'IN'
		},
		worksFor: {
			'@type': 'Organization',
			name: PROFILE.currentOrganization
		},
		alumniOf: {
			'@type': 'CollegeOrUniversity',
			name: PROFILE.education.institution
		},
		sameAs: [PROFILE.linkedinUrl, PROFILE.githubUrl, PROFILE.credlyUrl, PROFILE.topmateUrl],
		knowsAbout,
		...(credentials.length > 0 ? { hasCredential: credentials } : {})
	};

	const websiteNode: Record<string, unknown> = {
		'@type': 'WebSite',
		'@id': `${SITE_URL}/#website`,
		url: SITE_URL,
		name: `${PROFILE.name} — Portfolio`,
		description: PROFILE.seoDescription,
		author: { '@id': `${SITE_URL}/#person` }
	};

	const profilePageNode: Record<string, unknown> = {
		'@type': 'ProfilePage',
		'@id': `${SITE_URL}/#profilepage`,
		url: SITE_URL,
		name: PROFILE.seoTitle,
		description: PROFILE.seoDescription,
		mainEntity: { '@id': `${SITE_URL}/#person` },
		about: AGENTIC_AI_DIRECTION.pillars.map((pillar) => pillar.title)
	};

	const projectsListNode: Record<string, unknown> = {
		'@type': 'ItemList',
		'@id': `${SITE_URL}/#projects`,
		name: 'Open-Source & Personal Engineering Projects',
		itemListElement: PROJECTS.filter((p) => p.featured).map((project, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			item: {
				'@type': 'SoftwareSourceCode',
				name: project.title,
				description: project.summary,
				url: project.url,
				...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
				keywords: project.tags.join(', '),
				author: { '@id': `${SITE_URL}/#person` }
			}
		}))
	};

	const workRolesListNode: Record<string, unknown> = {
		'@type': 'ItemList',
		'@id': `${SITE_URL}/#experience`,
		name: 'Professional Experience',
		itemListElement: EXPERIENCES.map((exp, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			item: {
				'@type': 'OrganizationRole',
				roleName: exp.role,
				...(exp.isoStart ? { startDate: exp.isoStart } : {}),
				...(exp.isoEnd ? { endDate: exp.isoEnd } : {}),
				description: exp.summary,
				memberOf: {
					'@type': 'Organization',
					name: exp.company
				}
			}
		}))
	};

	return {
		'@context': 'https://schema.org',
		'@graph': [personNode, websiteNode, profilePageNode, projectsListNode, workRolesListNode]
	};
}
