import type { ExportRegion } from '$lib/types';

export const EXPORT_REGIONS: ExportRegion[] = [
	{
		id: 'middle-east',
		name: 'Middle East & Gulf',
		subLabel: 'Priority Target Region',
		description:
			'High commercial demand across hospitality, catering kitchens, food-service distributors, and seasoning blenders seeking reliable shelf-stable Indian onion ingredients.',
		focusPorts: ['Jebel Ali (UAE)', 'Dammam / Jeddah (KSA)', 'Sohar / Muscat (Oman)', 'Doha (Qatar)'],
		marketStatus: 'Target Market',
		coordinates: { x: 565, y: 205 }
	},
	{
		id: 'southeast-asia',
		name: 'Southeast Asia',
		subLabel: 'Target Market',
		description:
			'Growing packaged-food, noodle seasoning, and HORECA supply chains looking for consistent dehydrated vegetable cuts and flexible container shipping from India.',
		focusPorts: ['Singapore', 'Port Klang (Malaysia)', 'Ho Chi Minh City', 'Jakarta (Indonesia)'],
		marketStatus: 'Target Market',
		coordinates: { x: 740, y: 265 }
	},
	{
		id: 'europe',
		name: 'Europe',
		subLabel: 'Target Market',
		description:
			'Stringent food-safety, traceability, and packaging requirements where specification-driven documentation and batch verification are central to B2B trade.',
		focusPorts: ['Rotterdam', 'Hamburg', 'Antwerp', 'Felixstowe'],
		marketStatus: 'Target Market',
		coordinates: { x: 485, y: 120 }
	},
	{
		id: 'africa',
		name: 'Africa',
		subLabel: 'Target Market',
		description:
			'Dynamic wholesale and food-manufacturing hubs seeking cost-effective, ambient-stable dehydrated ingredients with dependable moisture-barrier export packing.',
		focusPorts: ['Mombasa (Kenya)', 'Dar es Salaam', 'Durban (South Africa)', 'Lagos (Nigeria)'],
		marketStatus: 'Target Market',
		coordinates: { x: 520, y: 280 }
	},
	{
		id: 'north-america',
		name: 'North America',
		subLabel: 'Target Market',
		description:
			'Long-haul industrial ingredient buyers requiring robust documentation workflows, consistent cut specifications, and moisture-protected palletized cargo.',
		focusPorts: ['New York / Newark', 'Houston', 'Los Angeles / Long Beach', 'Montreal'],
		marketStatus: 'Target Market',
		coordinates: { x: 205, y: 145 }
	},
	{
		id: 'other-markets',
		name: 'Other International Markets',
		subLabel: 'On Inquiry',
		description:
			'We welcome sourcing inquiries from importers across Oceania, Central Asia, East Asia, and Latin America subject to regulatory and freight feasibility.',
		focusPorts: ['Evaluated per buyer inquiry & route'],
		marketStatus: 'Target Market',
		coordinates: { x: 830, y: 345 }
	}
];

export const INDIA_HUB = { x: 645, y: 215 };
