export type ProductStatus = 'active' | 'coming_soon';

export interface ProductSpecification {
	label: string;
	value: string;
	note?: string;
}

export interface ProductFormOption {
	name: string;
	cut: string;
	description: string;
	status: 'available' | 'on_request';
}

export interface ProductPackagingOption {
	title: string;
	weight: string;
	details: string;
}

export interface ProductImage {
	src: string;
	alt: string;
	caption?: string;
}

export interface ProductCategory {
	id: string;
	slug: string;
	name: string;
	shortDescription: string;
	status: ProductStatus;
	image?: string;
	activeProductCount: number;
}

export interface Product {
	id: string;
	slug: string;
	name: string;
	shortName: string;
	categorySlug: string;
	categoryName: string;
	status: ProductStatus;
	tagline: string;
	summary: string;
	description: string[];
	heroImage: string;
	gallery: ProductImage[];
	forms: ProductFormOption[];
	specifications: ProductSpecification[];
	packagingOptions: ProductPackagingOption[];
	applications: string[];
	hsCodeNote: string;
	samplePolicy: string;
	seo: {
		title: string;
		description: string;
		keywords: string[];
	};
}

export interface BlogCategory {
	slug: string;
	name: string;
}

export interface BlogPost {
	slug: string;
	title: string;
	categorySlug: string;
	categoryName: string;
	excerpt: string;
	publishedLabel: string;
	readTime: string;
	isDraft: boolean;
	image: string;
	imageAlt: string;
	content: {
		heading?: string;
		paragraphs: string[];
		bullets?: string[];
	}[];
	seo: {
		title: string;
		description: string;
	};
}

export interface ExportRegion {
	id: string;
	name: string;
	subLabel: string;
	description: string;
	focusPorts: string[];
	marketStatus: 'Target Market';
	coordinates: { x: number; y: number };
}

export interface RfqInquiry {
	referenceId: string;
	submittedAt: string;
	status: 'New' | 'Under Review' | 'Quotation Sent' | 'Negotiation' | 'Confirmed' | 'Closed';
	fullName: string;
	companyName: string;
	businessEmail: string;
	phoneNumber: string;
	country: string;
	productName: string;
	productForm: string;
	requiredQuantity: string;
	quantityUnit: string;
	preferredPackaging: string;
	destinationPort: string;
	targetDeliveryDate: string;
	productSpecifications: string;
	additionalRequirements: string;
	attachedFileName?: string;
	attachedFileSize?: number;
}
