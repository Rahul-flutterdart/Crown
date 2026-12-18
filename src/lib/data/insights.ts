import type { BlogCategory, BlogPost } from '$lib/types';

export const BLOG_CATEGORIES: BlogCategory[] = [
	{ slug: 'all', name: 'All Insights' },
	{ slug: 'dehydrated-ingredients', name: 'Dehydrated Ingredients' },
	{ slug: 'export-documentation', name: 'Export Documentation' },
	{ slug: 'packaging-storage', name: 'Packaging & Storage' },
	{ slug: 'sourcing-quality', name: 'Sourcing & Quality' }
];

export const BLOG_POSTS: BlogPost[] = [
	{
		slug: 'why-commercial-kitchens-switch-to-dehydrated-onion-flakes',
		title: 'Why Commercial Kitchens & Caterers Evaluate Dehydrated Onion Flakes',
		categorySlug: 'dehydrated-ingredients',
		categoryName: 'Dehydrated Ingredients',
		excerpt:
			'How bulk dehydrated onion flakes help food-service operations stabilize prep workflows, minimize peeling waste, and manage seasonal price volatility.',
		publishedLabel: 'Editorial Draft',
		readTime: '5 min read',
		isDraft: true,
		image: '/images/onion-flakes-bowl.jpg',
		imageAlt: 'Bowl of uniform ivory dehydrated onion flakes on warm linen',
		content: [
			{
				paragraphs: [
					'For high-volume commercial kitchens, hotels, and catering operations, fresh onions are a foundational ingredient — yet they come with recurring operational friction: labor-intensive peeling and slicing, skin and trim waste, short ambient shelf life, and sharp seasonal price swings.',
					'Dehydrated onion flakes provide a practical, shelf-stable alternative when consistent aroma and flavor are required across soups, curries, gravies, and ready-to-cook bases.'
				]
			},
			{
				heading: 'Key Operational Advantages to Evaluate',
				paragraphs: [
					'Food-service buyers typically assess dehydrated onion flakes against three practical benchmarks during kitchen trials:'
				],
				bullets: [
					'Zero peeling, trimming, or chopping prep time during peak kitchen service.',
					'Ambient storage stability in moisture-sealed bulk packaging without refrigeration.',
					'Predictable dosing, uniform rehydration behavior, and reduced organic kitchen waste.'
				]
			},
			{
				heading: 'Testing Before Bulk Procurement',
				paragraphs: [
					'Because rehydration speed, aroma profile, and color depend on cut size, onion variety, and recipe method, we recommend commercial kitchens always run a controlled trial sample prior to confirming bulk export orders.'
				]
			}
		],
		seo: {
			title: 'Why Commercial Kitchens Use Dehydrated Onion Flakes | Crown & Crop Insights',
			description:
				'Editorial draft exploring how dehydrated onion flakes reduce prep labor, minimize waste, and stabilize ingredient planning for commercial kitchens and caterers.'
		}
	},
	{
		slug: 'export-documentation-checklist-dehydrated-vegetables',
		title: 'Essential Export Documentation Checklist for Dehydrated Vegetable Shipments',
		categorySlug: 'export-documentation',
		categoryName: 'Export Documentation',
		excerpt:
			'A practical overview of commercial, origin, phytosanitary, and shipping documents commonly requested in international agricultural trade.',
		publishedLabel: 'Editorial Draft',
		readTime: '6 min read',
		isDraft: true,
		image: '/images/global-logistics.jpg',
		imageAlt: 'International container port prepared for global agricultural exports',
		content: [
			{
				paragraphs: [
					'Smooth customs clearance at the destination port depends heavily on accurate, consistent export documentation prepared before cargo sails. While exact requirements vary by HS code, product form, and importing country regulations, B2B buyers generally coordinate a core document set.'
				]
			},
			{
				heading: 'Commonly Requested Trade & Shipping Documents',
				paragraphs: [
					'The following documents are frequently part of international dehydrated vegetable shipments:'
				],
				bullets: [
					'Commercial Invoice aligned with agreed Incoterms and buyer entity details.',
					'Packing List detailing net weight, gross weight, carton/bag counts, and lot marks.',
					'Bill of Lading (or Airway Bill) issued upon cargo loading.',
					'Certificate of Origin confirming Indian origin where applicable.',
					'Phytosanitary Certificate and Fumigation Certificate where required by destination authorities.',
					'Optional third-party lab or pre-shipment inspection reports when requested by the buyer.'
				]
			},
			{
				heading: 'Confirming Destination-Specific Requirements Early',
				paragraphs: [
					'Importers should always verify labeling rules, pesticide residue limits, and mandatory import permits with their customs broker before order confirmation so documentation timelines stay synchronized with vessel schedules.'
				]
			}
		],
		seo: {
			title: 'Export Documentation Checklist for Dehydrated Vegetables | Crown & Crop Insights',
			description:
				'Understand the standard commercial, origin, phytosanitary, and shipping documents involved in importing dehydrated vegetables from India.'
		}
	},
	{
		slug: 'moisture-barrier-packaging-for-long-haul-onion-exports',
		title: 'Moisture-Barrier Packaging & Storage Best Practices for Ocean Freight',
		categorySlug: 'packaging-storage',
		categoryName: 'Packaging & Storage',
		excerpt:
			'Why inner food-grade liners, carton rigidity, and dry warehouse handling matter when shipping hygroscopic dehydrated onion flakes across marine routes.',
		publishedLabel: 'Editorial Draft',
		readTime: '4 min read',
		isDraft: true,
		image: '/images/export-packaging.jpg',
		imageAlt: 'Palletized bulk multi-wall kraft export bags and corrugated cartons in warehouse',
		content: [
			{
				paragraphs: [
					'Dehydrated onion flakes are naturally hygroscopic — meaning they readily absorb ambient moisture if exposed to humid air. During ocean transit across varying climate zones, packaging integrity directly protects product crispness, aroma, and shelf life.'
				]
			},
			{
				heading: 'Packaging Elements That Protect Product Integrity',
				paragraphs: [
					'Standard 20 kg and 25 kg export packs combine layered protection to reduce moisture ingress and physical crushing:'
				],
				bullets: [
					'Sealed food-grade inner poly liner to isolate flakes from ambient humidity.',
					'Durable multi-wall kraft paper sack or corrugated outer carton for stacking strength.',
					'Clear lot labeling and dry palletization to streamline warehouse receiving.',
					'Desiccant consideration and clean, dry container inspection prior to stuffing.'
				]
			},
			{
				heading: 'Post-Arrival Storage Guidelines',
				paragraphs: [
					'Upon arrival, importers should keep cartons off bare floors on pallets in a cool, dry, well-ventilated store away from direct sunlight and pungent non-compatible cargo. Resealing opened liners promptly preserves crunch and flavor.'
				]
			}
		],
		seo: {
			title: 'Bulk Export Packaging for Dehydrated Onion Flakes | Crown & Crop Insights',
			description:
				'Best practices for moisture-barrier bulk packaging and post-arrival storage when exporting dehydrated onion flakes by sea.'
		}
	},
	{
		slug: 'how-to-evaluate-a-dehydrated-onion-specification-sheet',
		title: 'How Global Buyers Evaluate a Dehydrated Onion Flakes Specification Sheet',
		categorySlug: 'sourcing-quality',
		categoryName: 'Sourcing & Quality',
		excerpt:
			'A practical guide to reviewing cut size, moisture target, color tone, foreign-matter limits, and sample approval criteria when sourcing from India.',
		publishedLabel: 'Editorial Draft',
		readTime: '5 min read',
		isDraft: true,
		image: '/images/quality-inspection.jpg',
		imageAlt: 'Quality inspector examining dehydrated onion flakes on a stainless steel tray',
		content: [
			{
				paragraphs: [
					'Professional agricultural sourcing starts with clear, unambiguous product specifications. Before requesting commercial quotations, experienced procurement teams align on the physical and compliance parameters that define suitability for their end application.'
				]
			},
			{
				heading: 'Parameters Worth Clarifying in Your RFQ',
				paragraphs: [
					'Providing clear expectations up front helps suppliers match the right lot accurately:'
				],
				bullets: [
					'Desired onion type (e.g., white) and cut format (flakes, chopped, minced, granules, or powder).',
					'Maximum acceptable moisture percentage for your target shelf life and climate.',
					'Visual color expectations and acceptable flake size range.',
					'Destination regulatory testing requirements (microbiological or chemical residue parameters).',
					'Net pack weight, inner liner preference, and container load target.'
				]
			}
		],
		seo: {
			title: 'Evaluating Dehydrated Onion Specifications | Crown & Crop Insights',
			description:
				'Key physical, moisture, visual, and compliance parameters global B2B buyers should include when sourcing dehydrated onion flakes from India.'
		}
	}
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
	return BLOG_POSTS.find((p) => p.slug === slug);
}
