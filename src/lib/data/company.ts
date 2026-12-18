export const COMPANY = {
	name: 'Crown & Crop International',
	shortName: 'Crown & Crop',
	tagline: "Sourcing Nature's Finest for Global Markets",
	positioning: 'Connecting Global Markets with Quality Agricultural Products.',
	businessType: 'Agricultural Products Exporter · International B2B Supplier · Global Sourcing Partner',
	origin: 'India',
	email: 'rahul.codecraft@gmail.com',
	phonePlaceholder: '+91 62053 91121',
	phoneRaw: '+916205391121',
	whatsappUrl: 'https://wa.me/916205391121',
	linkedinUrl: 'https://www.linkedin.com',
	officeAddress: '[Registered Office Address, Gujarat / Maharashtra, India — Editable Placeholder]',
	workingHours: 'Monday – Saturday · 09:30 – 18:30 IST (UTC+5:30)',
	domain: 'https://rahul-flutterdart.github.io/Crown',
	responseTarget: 'We aim to acknowledge all commercial inquiries promptly and share preliminary sourcing information once your product requirements are reviewed.'
} as const;

export const NAV_LINKS = [
	{ label: 'Home', href: '/' },
	{ label: 'About', href: '/about' },
	{ label: 'Products', href: '/products', hasDropdown: true },
	{ label: 'Quality', href: '/quality' },
	{ label: 'Export Markets', href: '/export-markets' },
	{ label: 'Insights', href: '/insights' },
	{ label: 'Contact', href: '/contact' }
] as const;

export const EXPORT_PROCESS_STEPS = [
	{
		step: '01',
		title: 'Buyer Inquiry',
		summary:
			'Share your required product, grade or cut, target volume, preferred packaging, and destination port.'
	},
	{
		step: '02',
		title: 'Product Specification Confirmation',
		summary:
			'We align on product form, visual parameters, moisture tolerances, packing format, and applicable destination requirements.'
	},
	{
		step: '03',
		title: 'Quotation & Commercial Agreement',
		summary:
			'Receive a clear commercial offer covering Incoterms, estimated lead time, payment terms, and sample options where needed.'
	},
	{
		step: '04',
		title: 'Quality & Batch Verification',
		summary:
			'Lots are coordinated for visual, physical, and batch-level verification aligned to the agreed buyer specification sheet.'
	},
	{
		step: '05',
		title: 'Packaging & Shipment Preparation',
		summary:
			'Products are packed into export-grade liners and outer cartons or sacks, palletized where requested, and prepared for dispatch.'
	},
	{
		step: '06',
		title: 'Export Documentation & Dispatch',
		summary:
			'Required commercial and shipping documents are compiled accurately and coordinated through shipment dispatch and tracking.'
	}
] as const;

export const WHY_CHOOSE_US = [
	{
		number: '01',
		title: 'Quality-Focused Sourcing',
		description:
			'Structured supplier evaluation focused on raw-material suitability, hygienic handling, and product consistency.'
	},
	{
		number: '02',
		title: 'Reliable Supplier Coordination',
		description:
			'Single-point coordination between Indian processing partners, inspection teams, packaging vendors, and overseas buyers.'
	},
	{
		number: '03',
		title: 'Consistent Product Specifications',
		description:
			'Every commercial lot is mapped to clearly documented buyer parameters before packing and dispatch.'
	},
	{
		number: '04',
		title: 'Flexible Bulk Packaging',
		description:
			'Export-ready bulk packing configurations (such as 20 kg and 25 kg options) tailored to importer and food-service requirements.'
	},
	{
		number: '05',
		title: 'Export Documentation Support',
		description:
			'Organized preparation of commercial invoices, packing lists, certificates of origin, and destination-specific trade paperwork.'
	},
	{
		number: '06',
		title: 'International Logistics Coordination',
		description:
			'Planned container loading, freight booking support, and transparent communication from port departure to arrival.'
	}
] as const;
