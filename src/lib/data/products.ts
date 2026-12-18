import type { Product, ProductCategory } from '$lib/types';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
	{
		id: 'cat-dehydrated',
		slug: 'dehydrated-vegetables',
		name: 'Dehydrated Vegetables',
		shortDescription:
			'Carefully processed, shelf-stable dehydrated vegetable ingredients built for commercial food manufacturing and bulk trade.',
		status: 'active',
		image: '/images/onion-flakes-main.jpg',
		activeProductCount: 1
	},
	{
		id: 'cat-spices',
		slug: 'spices-seasonings',
		name: 'Spices & Seasonings',
		shortDescription:
			'Planned expansion into Indian whole and ground spices, sourced to commercial food-ingredient specifications.',
		status: 'coming_soon',
		activeProductCount: 0
	},
	{
		id: 'cat-commodities',
		slug: 'agricultural-commodities',
		name: 'Agricultural Commodities',
		shortDescription:
			'Future sourcing vertical covering select Indian bulk agricultural commodities based on buyer demand.',
		status: 'coming_soon',
		activeProductCount: 0
	},
	{
		id: 'cat-grains',
		slug: 'grains-pulses',
		name: 'Grains & Pulses',
		shortDescription:
			'Planned expansion into staple Indian grains, rice varieties, and export-grade pulses for global wholesalers.',
		status: 'coming_soon',
		activeProductCount: 0
	},
	{
		id: 'cat-processed',
		slug: 'processed-food-ingredients',
		name: 'Processed Food Ingredients',
		shortDescription:
			'Upcoming range of pantry-ready processed vegetable blends, powders, and culinary bases for industrial kitchens.',
		status: 'coming_soon',
		activeProductCount: 0
	},
	{
		id: 'cat-other',
		slug: 'other-agricultural-products',
		name: 'Other Agricultural Products',
		shortDescription:
			'Custom B2B sourcing inquiries for seasonal Indian agricultural produce are evaluated on a case-by-case basis.',
		status: 'coming_soon',
		activeProductCount: 0
	}
];

/**
 * Scalable product catalogue.
 * Launching with one flagship product — Dehydrated Onion Flakes.
 * Additional products can be appended directly to this array without modifying page layouts.
 */
export const PRODUCTS: Product[] = [
	{
		id: 'prod-dehydrated-onion-flakes',
		slug: 'dehydrated-onion-flakes',
		name: 'Dehydrated Onion Flakes',
		shortName: 'Onion Flakes',
		categorySlug: 'dehydrated-vegetables',
		categoryName: 'Dehydrated Vegetables',
		status: 'active',
		tagline: 'Our Flagship Export Product',
		summary:
			'Premium dehydrated onion flakes produced from carefully selected Indian onions and processed to preserve their characteristic aroma, flavor, and convenient bulk storage properties.',
		description: [
			'Dehydrated onion flakes are produced from carefully selected onions and processed to preserve their characteristic aroma, flavor, and convenient storage properties. Built for food manufacturers, seasoning blenders, commercial kitchens, food-service distributors, and bulk ingredient buyers, they offer year-round operational consistency without the peeling labor, shrink loss, or cold-chain dependency of fresh onions.',
			'Crown & Crop International currently focuses our sourcing and quality coordination on Dehydrated Onion Flakes as our flagship export line — allowing dedicated attention to raw-material alignment, cut uniformity, moisture control documentation, and export-grade bulk packaging before we progressively expand into additional agricultural products.'
		],
		heroImage: '/images/onion-flakes-main.jpg',
		gallery: [
			{
				src: '/images/onion-flakes-main.jpg',
				alt: 'Crisp ivory-white dehydrated onion flakes beside a natural kraft export pouch on dark slate',
				caption: 'Dehydrated Onion Flakes — studio close-up illustrating flake uniformity and natural ivory appearance.'
			},
			{
				src: '/images/onion-flakes-bowl.jpg',
				alt: 'Uniform dehydrated onion flakes in a matte ceramic bowl on warm ivory linen',
				caption: 'Sorted flake cut suited for commercial kitchens, soups, sauces, and seasoning applications.'
			},
			{
				src: '/images/processing-facility.jpg',
				alt: 'Hygienic stainless-steel dehydration trays inside a clean processing facility',
				caption: 'Reference visual illustrating controlled, food-grade dehydration handling standards.'
			},
			{
				src: '/images/export-packaging.jpg',
				alt: 'Palletized bulk multi-wall kraft export bags and corrugated cartons in an orderly warehouse',
				caption: 'Representative bulk export packaging format designed for container transit protection.'
			}
		],
		forms: [
			{
				name: 'Onion Flakes (Kibbled)',
				cut: 'Primary Flagship Format',
				description:
					'Crisp, sliced dried onion pieces ideal for ready-to-cook meals, curries, gravies, commercial catering, and food-service kitchens.',
				status: 'available'
			},
			{
				name: 'Onion Chopped',
				cut: 'Available on Request',
				description:
					'Uniform medium-coarse cuts suited for dry soup mixes, sauces, marinades, and industrial food formulations.',
				status: 'on_request'
			},
			{
				name: 'Onion Minced',
				cut: 'Available on Request',
				description:
					'Finer cut size engineered for fast rehydration in spice blends, dips, dressings, and snack seasonings.',
				status: 'on_request'
			},
			{
				name: 'Onion Granules',
				cut: 'Available on Request',
				description:
					'Free-flowing granular particles designed for dry seasoning rubs, meat processing, and automated dosing lines.',
				status: 'on_request'
			},
			{
				name: 'Onion Powder',
				cut: 'Available on Request',
				description:
					'Fine milled onion ingredient for instant flavor dispersion in coatings, savory snacks, and culinary sauces.',
				status: 'on_request'
			}
		],
		specifications: [
			{
				label: 'Product Name',
				value: 'Dehydrated Onion Flakes (White / Other varieties on inquiry)'
			},
			{
				label: 'Onion Variety',
				value: 'Available on request',
				note: 'Confirmed per seasonal lot and buyer preference'
			},
			{
				label: 'Country of Origin',
				value: 'India'
			},
			{
				label: 'Color & Appearance',
				value: 'Available on request',
				note: 'Batch photo and physical evaluation sample available prior to order'
			},
			{
				label: 'Moisture Percentage',
				value: 'Available on request',
				note: 'Verified against agreed lot specification sheet'
			},
			{
				label: 'Mesh / Particle Size',
				value: 'Available on request',
				note: 'Standard flake cut confirmed upon inquiry'
			},
			{
				label: 'Microbiological Parameters',
				value: 'Available on request',
				note: 'Third-party lab analysis coordinated where required by buyer'
			},
			{
				label: 'Foreign Matter Limits',
				value: 'Available on request',
				note: 'Specified in final commercial quality agreement'
			},
			{
				label: 'Standard Bulk Packaging',
				value: '20 kg / 25 kg Export Bulk Options (Customizable on request)',
				note: 'Food-grade inner liner inside multi-wall kraft sack or corrugated carton'
			},
			{
				label: 'Shelf Life',
				value: 'Available on request',
				note: 'Depends on moisture level, barrier packaging, and storage environment'
			},
			{
				label: 'Storage Conditions',
				value: 'Cool, dry, well-ventilated area away from direct sunlight and strong odors'
			},
			{
				label: 'Certifications & Compliance Docs',
				value: 'Available on request',
				note: 'Only valid, applicable supplier/batch certificates are provided — no unverified claims'
			},
			{
				label: 'Minimum Order Quantity (MOQ)',
				value: 'Available on request',
				note: 'Evaluated based on destination port, packaging, and container plan'
			},
			{
				label: 'Sample Availability',
				value: 'Available on request',
				note: 'Kitchen evaluation and buyer approval samples arranged upon inquiry'
			}
		],
		packagingOptions: [
			{
				title: '20 kg Bulk Export Pack',
				weight: '20 kg Net',
				details:
					'Food-grade poly-lined inner bag inside a sturdy kraft paper sack or export-grade corrugated carton.'
			},
			{
				title: '25 kg Bulk Export Pack',
				weight: '25 kg Net',
				details:
					'Standard commercial bulk format suited for wholesale importers, spice blenders, and food-service distributors.'
			},
			{
				title: 'Custom Buyer Labelling & Sizing',
				weight: 'On Request',
				details:
					'Private-label pouching, palletization, or alternate carton weights coordinated subject to MOQ confirmation.'
			}
		],
		applications: [
			'Commercial kitchens, hotels & catering operators',
			'Seasoning blenders & spice mix manufacturers',
			'Sauces, gravies, soups & ready-to-cook meal brands',
			'Food-service wholesalers & regional distributors',
			'Bakery, savory snacks & instant food processors',
			'Private-label retail re-packers & importers'
		],
		hsCodeNote:
			'HS classification and import duty treatments vary by product form and destination country. Please confirm the applicable HS code with your licensed customs broker prior to import.',
		samplePolicy:
			'Buyer evaluation and kitchen test samples can be requested directly through our RFQ form. Courier arrangements, sample quantities, and documentation are confirmed after reviewing your commercial profile.',
		seo: {
			title: 'Dehydrated Onion Flakes Exporter India | Crown & Crop International',
			description:
				'B2B bulk supplier and exporter of Indian dehydrated onion flakes for food manufacturers, catering distributors, and global importers. Request product specifications and bulk quotes.',
			keywords: [
				'dehydrated onion flakes exporter India',
				'bulk dehydrated onion flakes supplier',
				'Indian agricultural products exporter',
				'dehydrated onion wholesale',
				'food ingredient export company India'
			]
		}
	}
];

export function getActiveProducts(): Product[] {
	return PRODUCTS.filter((p) => p.status === 'active');
}

export function getProductBySlug(slug: string): Product | undefined {
	return PRODUCTS.find((p) => p.slug === slug);
}
