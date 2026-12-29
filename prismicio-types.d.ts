import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

type LocationDocumentDataSlicesSlice = never

/**
 * Item in *Location → Fax Numbers*
 */
export interface LocationDocumentDataFaxesItem {
	/**
	 * Label field in *Location → Fax Numbers*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location.faxes[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Number field in *Location → Fax Numbers*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location.faxes[].number
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	number: prismic.KeyTextField;
}

/**
 * Content for Location documents
 */
interface LocationDocumentData {
	/**
	 * Title field in *Location*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Body field in *Location*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Location Description
	 * - **API ID Path**: location.body
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Slice Zone field in *Location*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<LocationDocumentDataSlicesSlice>;/**
	 * Address field in *Location*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location.address
	 * - **Tab**: Info
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	address: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Phone field in *Location*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Phone Number
	 * - **API ID Path**: location.phone
	 * - **Tab**: Info
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	phone: prismic.KeyTextField;
	
	/**
	 * Fax Numbers field in *Location*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location.faxes[]
	 * - **Tab**: Info
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	faxes: prismic.GroupField<Simplify<LocationDocumentDataFaxesItem>>;
	
	/**
	 * Hours field in *Location*
	 *
	 * - **Field Type**: Table
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location.hours
	 * - **Tab**: Info
	 * - **Documentation**: https://prismic.io/docs/fields/table
	 */
	hours: prismic.TableField;/**
	 * Region field in *Location*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Florida
	 * - **API ID Path**: location.region
	 * - **Tab**: Meta
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	region: prismic.SelectField<"Florida" | "Alabama", "filled">;
	
	/**
	 * Sort Order field in *Location*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location.priority
	 * - **Tab**: Meta
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	priority: prismic.NumberField;/**
	 * Meta Title field in *Location*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: location.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Location*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: location.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Location*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: location.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Location document from Prismic
 *
 * - **API ID**: `location`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type LocationDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<LocationDocumentData>, "location", Lang>;

type PageDocumentDataSlicesSlice = InteractiveSlice | FormIntakeSlice | FeedSlice | ContentSlice | CollectionSlice | CallToActionSlice | HeroSlice

/**
 * Content for Page documents
 */
interface PageDocumentData {
	/**
	 * Slice Zone field in *Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.slices[]
	 * - **Tab**: Page
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PageDocumentDataSlicesSlice>;/**
	 * Meta Social Image field in *Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.meta_image
	 * - **Tab**: Meta & SEO
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Title field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.meta_title
	 * - **Tab**: Meta & SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Description field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.meta_description
	 * - **Tab**: Meta & SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Social Title field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.meta_social_title
	 * - **Tab**: Meta & SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_social_title: prismic.KeyTextField;
	
	/**
	 * Social Description field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.meta_social_description
	 * - **Tab**: Meta & SEO
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_social_description: prismic.KeyTextField;
}

/**
 * Page document from Prismic
 *
 * - **API ID**: `page`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PageDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PageDocumentData>, "page", Lang>;

type PostDocumentDataSlicesSlice = never

/**
 * Content for Post documents
 */
interface PostDocumentData {
	/**
	 * Featured Image field in *Post*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.img
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<never>;
	
	/**
	 * Title field in *Post*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Post Date field in *Post*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: Date of Publication
	 * - **API ID Path**: post.date
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	date: prismic.DateField;
	
	/**
	 * Links field in *Post*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: External Link (Newsletter, etc)
	 * - **API ID Path**: post.links
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
	
	/**
	 * Body field in *Post*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.body
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Slice Zone field in *Post*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PostDocumentDataSlicesSlice>;/**
	 * Podcast (Audio) field in *Post*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.podcast
	 * - **Tab**: Media
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	podcast: prismic.EmbedField
	
	/**
	 * Video field in *Post*
	 *
	 * - **Field Type**: Embed
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.video
	 * - **Tab**: Media
	 * - **Documentation**: https://prismic.io/docs/fields/embed
	 */
	video: prismic.EmbedField/**
	 * Meta Title field in *Post*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: post.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Post*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: post.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Post*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: post.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Post document from Prismic
 *
 * - **API ID**: `post`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PostDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PostDocumentData>, "post", Lang>;

type TeamDocumentDataSlicesSlice = never

/**
 * Item in *Team → Locations*
 */
export interface TeamDocumentDataLocationsItem {
	/**
	 * Location field in *Team → Locations*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.locations[].location
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	location: prismic.ContentRelationshipField<"location">;
}

/**
 * Content for Team documents
 */
interface TeamDocumentData {
	/**
	 * Headshot field in *Team*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.img
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<never>;
	
	/**
	 * Name field in *Team*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Full Name
	 * - **API ID Path**: team.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Degree field in *Team*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.degree
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	degree: prismic.KeyTextField;
	
	/**
	 * Bio field in *Team*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.bio
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	bio: prismic.RichTextField;
	
	/**
	 * Affiliations field in *Team*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: List Doctor's Academic and Relevant Affiliations
	 * - **API ID Path**: team.affiliations
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	affiliations: prismic.RichTextField;
	
	/**
	 * Slice Zone field in *Team*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<TeamDocumentDataSlicesSlice>;/**
	 * Sort Order field in *Team*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.priority
	 * - **Tab**: Meta
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	priority: prismic.NumberField;
	
	/**
	 * Team field in *Team*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: Team Member Group
	 * - **Default Value**: Doctor
	 * - **API ID Path**: team.team
	 * - **Tab**: Meta
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	team: prismic.SelectField<"Doctor" | "Provider" | "Staff", "filled">;
	
	/**
	 * Locations field in *Team*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.locations[]
	 * - **Tab**: Meta
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	locations: prismic.GroupField<Simplify<TeamDocumentDataLocationsItem>>;/**
	 * Meta Title field in *Team*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: team.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Team*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: team.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Team*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Team document from Prismic
 *
 * - **API ID**: `team`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TeamDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<TeamDocumentData>, "team", Lang>;

export type AllDocumentTypes = LocationDocument | PageDocument | PostDocument | TeamDocument;

/**
 * Item in *CallToAction → Cards → Primary → Links*
 */
export interface CallToActionSliceDefaultPrimaryItemsItem {
	/**
	 * Label field in *CallToAction → Cards → Primary → Links*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.items[].subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *CallToAction → Cards → Primary → Links*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Link field in *CallToAction → Cards → Primary → Links*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.items[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Color field in *CallToAction → Cards → Primary → Links*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: Card Color
	 * - **Default Value**: Indigo
	 * - **API ID Path**: call_to_action.default.primary.items[].color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"Indigo" | "Blue" | "Green" | "Red" | "White" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 50" | "Zinc 100" | "Zinc 200", "filled">;
}

/**
 * Item in *CallToAction → Split → Primary → Links*
 */
export interface CallToActionSliceSplitPrimaryItemsItem {
	/**
	 * Image field in *CallToAction → Split → Primary → Links*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.split.primary.items[].img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"md" | "sm" | "blur">;
	
	/**
	 * Label field in *CallToAction → Split → Primary → Links*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.split.primary.items[].subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *CallToAction → Split → Primary → Links*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.split.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *CallToAction → Split → Primary → Links*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.split.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Link field in *CallToAction → Split → Primary → Links*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.split.primary.items[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Color field in *CallToAction → Split → Primary → Links*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: Background Color
	 * - **Default Value**: Indigo 800
	 * - **API ID Path**: call_to_action.split.primary.items[].color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
}

/**
 * Primary content in *CallToAction → Cards → Primary*
 */
export interface CallToActionSliceDefaultPrimary {
	/**
	 * Image field in *CallToAction → Cards → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"blur">;
	
	/**
	 * Label field in *CallToAction → Cards → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *CallToAction → Cards → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *CallToAction → Cards → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *CallToAction → Cards → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<CallToActionSliceDefaultPrimaryItemsItem>>;
}

/**
 * Cards variation for CallToAction Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSliceDefault = prismic.SharedSliceVariation<"default", Simplify<CallToActionSliceDefaultPrimary>, never>;

/**
 * Primary content in *CallToAction → Split → Primary*
 */
export interface CallToActionSliceSplitPrimary {
	/**
	 * Label field in *CallToAction → Split → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.split.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *CallToAction → Split → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.split.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *CallToAction → Split → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.split.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *CallToAction → Split → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.split.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<CallToActionSliceSplitPrimaryItemsItem>>;
}

/**
 * Split variation for CallToAction Slice
 *
 * - **API ID**: `split`
 * - **Description**: Split
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSliceSplit = prismic.SharedSliceVariation<"split", Simplify<CallToActionSliceSplitPrimary>, never>;

/**
 * Slice variation for *CallToAction*
 */
type CallToActionSliceVariation = CallToActionSliceDefault | CallToActionSliceSplit

/**
 * CallToAction Shared Slice
 *
 * - **API ID**: `call_to_action`
 * - **Description**: CallToAction
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSlice = prismic.SharedSlice<"call_to_action", CallToActionSliceVariation>;

/**
 * Item in *Collection → Prose → Primary → Items*
 */
export interface CollectionSliceDefaultPrimaryItemsItem {
	/**
	 * Label field in *Collection → Prose → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.default.primary.items[].subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → Prose → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.default.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *Collection → Prose → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.default.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Link field in *Collection → Prose → Primary → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.default.primary.items[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *Collection → Cards → Primary → Items*
 */
export interface CollectionSliceCardsPrimaryItemsItem {
	/**
	 * Title field in *Collection → Cards → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.cards.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *Collection → Cards → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.cards.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
}

/**
 * Item in *Collection → List → Primary → Items*
 */
export interface CollectionSliceListPrimaryItemsItem {
	/**
	 * Label field in *Collection → List → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.list.primary.items[].subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → List → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.list.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *Collection → List → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.list.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * List Items field in *Collection → List → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.list.primary.items[].list
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	list: prismic.RichTextField;
	
	/**
	 * List Columns field in *Collection → List → Primary → Items*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.list.primary.items[].cols
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	cols: prismic.SelectField<"1" | "2" | "3" | "4" | "5" | "6">;
}

/**
 * Item in *Collection → Columns → Primary → Items*
 */
export interface CollectionSliceColumnsPrimaryItemsItem {
	/**
	 * Label field in *Collection → Columns → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.columns.primary.items[].subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → Columns → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.columns.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *Collection → Columns → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.columns.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
}

/**
 * Item in *Collection → Featured Links → Primary → Items*
 */
export interface CollectionSliceFeaturedPrimaryItemsItem {
	/**
	 * Title field in *Collection → Featured Links → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.featured.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *Collection → Featured Links → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.featured.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
}

/**
 * Item in *Collection → Toggles → Primary → Items*
 */
export interface CollectionSliceTogglesPrimaryItemsItem {
	/**
	 * Title field in *Collection → Toggles → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.toggles.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *Collection → Toggles → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.toggles.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *Collection → Toggles → Primary → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.toggles.primary.items[].links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Default" | "Call to Action">>;
	
	/**
	 * Group field in *Collection → Toggles → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.toggles.primary.items[].group
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	group: prismic.KeyTextField;
}

/**
 * Item in *Collection → FAQ → Primary → Items*
 */
export interface CollectionSliceFaqPrimaryItemsItem {
	/**
	 * Title field in *Collection → FAQ → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.faq.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *Collection → FAQ → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.faq.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *Collection → FAQ → Primary → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.faq.primary.items[].links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Default" | "Call to Action">>;
	
	/**
	 * Group field in *Collection → FAQ → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.faq.primary.items[].group
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	group: prismic.KeyTextField;
}

/**
 * Item in *Collection → Previews → Primary → Items*
 */
export interface CollectionSlicePreviewsPrimaryItemsItem {
	/**
	 * Label field in *Collection → Previews → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.previews.primary.items[].subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → Previews → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.previews.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *Collection → Previews → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.previews.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * List Items field in *Collection → Previews → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.previews.primary.items[].list
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	list: prismic.RichTextField;
	
	/**
	 * List Columns field in *Collection → Previews → Primary → Items*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.previews.primary.items[].cols
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	cols: prismic.SelectField<"1" | "2" | "3" | "4" | "5" | "6">;
}

/**
 * Item in *Collection → Popovers → Primary → Items*
 */
export interface CollectionSlicePopoversPrimaryItemsItem {
	/**
	 * Image field in *Collection → Popovers → Primary → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.popovers.primary.items[].img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"sm" | "blur">;
	
	/**
	 * Title field in *Collection → Popovers → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.popovers.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *Collection → Popovers → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.popovers.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Trigger Text field in *Collection → Popovers → Primary → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Text to trigger popover
	 * - **API ID Path**: collection.popovers.primary.items[].cta
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	cta: prismic.KeyTextField;
	
	/**
	 * Links field in *Collection → Popovers → Primary → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.popovers.primary.items[].links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
}

/**
 * Item in *Collection → Alpha Groups → Primary → Featured*
 */
export interface CollectionSliceAlphaPrimaryFeaturedItem {
	/**
	 * Brand Image or Logo field in *Collection → Alpha Groups → Primary → Featured*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.alpha.primary.featured[].img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"blur">;
	
	/**
	 * Link field in *Collection → Alpha Groups → Primary → Featured*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: Link to Brand Website
	 * - **API ID Path**: collection.alpha.primary.featured[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *Collection → Highlight → Primary → Items*
 */
export interface CollectionSliceHighlightPrimaryItemsItem {
	/**
	 * Title field in *Collection → Highlight → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.highlight.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *Collection → Highlight → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.highlight.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *Collection → Highlight → Primary → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.highlight.primary.items[].links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, "Default" | "Call to Action">>;
}

/**
 * Primary content in *Collection → Prose → Primary*
 */
export interface CollectionSliceDefaultPrimary {
	/**
	 * Label field in *Collection → Prose → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.default.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → Prose → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Main Heading
	 * - **API ID Path**: collection.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Collection → Prose → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Introduce the Collection
	 * - **API ID Path**: collection.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Link field in *Collection → Prose → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.default.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
	
	/**
	 * Content Position field in *Collection → Prose → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Right
	 * - **API ID Path**: collection.default.primary.position
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	position: prismic.SelectField<"Right" | "Left", "filled">;
	
	/**
	 * Background Color field in *Collection → Prose → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: collection.default.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Items field in *Collection → Prose → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<CollectionSliceDefaultPrimaryItemsItem>>;
}

/**
 * Prose variation for Collection Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CollectionSliceDefault = prismic.SharedSliceVariation<"default", Simplify<CollectionSliceDefaultPrimary>, never>;

/**
 * Primary content in *Collection → Cards → Primary*
 */
export interface CollectionSliceCardsPrimary {
	/**
	 * Banner Image field in *Collection → Cards → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.cards.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"lg" | "md" | "blur">;
	
	/**
	 * Label field in *Collection → Cards → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.cards.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → Cards → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Main Heading
	 * - **API ID Path**: collection.cards.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Collection → Cards → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Introduce the Collection
	 * - **API ID Path**: collection.cards.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *Collection → Cards → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.cards.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.LinkField<string, string, unknown, prismic.FieldState, "Default" | "Call to Action">;
	
	/**
	 * Columns field in *Collection → Cards → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.cards.primary.cols
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	cols: prismic.SelectField<"1" | "2" | "3" | "4">;
	
	/**
	 * Background Color field in *Collection → Cards → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: collection.cards.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Items field in *Collection → Cards → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.cards.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<CollectionSliceCardsPrimaryItemsItem>>;
}

/**
 * Cards variation for Collection Slice
 *
 * - **API ID**: `cards`
 * - **Description**: Cards
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CollectionSliceCards = prismic.SharedSliceVariation<"cards", Simplify<CollectionSliceCardsPrimary>, never>;

/**
 * Primary content in *Collection → List → Primary*
 */
export interface CollectionSliceListPrimary {
	/**
	 * Label field in *Collection → List → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.list.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → List → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Main Heading
	 * - **API ID Path**: collection.list.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Collection → List → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Introduce the Collection
	 * - **API ID Path**: collection.list.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Columns field in *Collection → List → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.list.primary.cols
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	cols: prismic.SelectField<"1" | "2" | "3" | "4" | "5" | "6">;
	
	/**
	 * Background Color field in *Collection → List → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: collection.list.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Items field in *Collection → List → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.list.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<CollectionSliceListPrimaryItemsItem>>;
}

/**
 * List variation for Collection Slice
 *
 * - **API ID**: `list`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CollectionSliceList = prismic.SharedSliceVariation<"list", Simplify<CollectionSliceListPrimary>, never>;

/**
 * Primary content in *Collection → Columns → Primary*
 */
export interface CollectionSliceColumnsPrimary {
	/**
	 * Label field in *Collection → Columns → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.columns.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → Columns → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Main Heading
	 * - **API ID Path**: collection.columns.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Collection → Columns → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Introduce the Collection
	 * - **API ID Path**: collection.columns.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Link field in *Collection → Columns → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.columns.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
	
	/**
	 * Columns field in *Collection → Columns → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.columns.primary.cols
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	cols: prismic.SelectField<"1" | "2" | "3" | "4" | "5" | "6">;
	
	/**
	 * Background Color field in *Collection → Columns → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: collection.columns.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Items field in *Collection → Columns → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.columns.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<CollectionSliceColumnsPrimaryItemsItem>>;
}

/**
 * Columns variation for Collection Slice
 *
 * - **API ID**: `columns`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CollectionSliceColumns = prismic.SharedSliceVariation<"columns", Simplify<CollectionSliceColumnsPrimary>, never>;

/**
 * Primary content in *Collection → Featured Links → Primary*
 */
export interface CollectionSliceFeaturedPrimary {
	/**
	 * Image field in *Collection → Featured Links → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.featured.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"md" | "blur">;
	
	/**
	 * Label field in *Collection → Featured Links → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.featured.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → Featured Links → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Main Heading
	 * - **API ID Path**: collection.featured.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Collection → Featured Links → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Introduce the Collection
	 * - **API ID Path**: collection.featured.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Link field in *Collection → Featured Links → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.featured.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.LinkField<string, string, unknown, prismic.FieldState, "Default" | "Call to Action">;
	
	/**
	 * Background Color field in *Collection → Featured Links → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: collection.featured.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Box Color field in *Collection → Featured Links → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Slate 50
	 * - **API ID Path**: collection.featured.primary.accent
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	accent: prismic.SelectField<"Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Items field in *Collection → Featured Links → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.featured.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<CollectionSliceFeaturedPrimaryItemsItem>>;
}

/**
 * Featured Links variation for Collection Slice
 *
 * - **API ID**: `featured`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CollectionSliceFeatured = prismic.SharedSliceVariation<"featured", Simplify<CollectionSliceFeaturedPrimary>, never>;

/**
 * Primary content in *Collection → Toggles → Primary*
 */
export interface CollectionSliceTogglesPrimary {
	/**
	 * Image field in *Collection → Toggles → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.toggles.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"blur">;
	
	/**
	 * Label field in *Collection → Toggles → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.toggles.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → Toggles → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Main Heading
	 * - **API ID Path**: collection.toggles.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Collection → Toggles → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Introduce the Collection
	 * - **API ID Path**: collection.toggles.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Background Color field in *Collection → Toggles → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: collection.toggles.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Items field in *Collection → Toggles → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.toggles.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<CollectionSliceTogglesPrimaryItemsItem>>;
}

/**
 * Toggles variation for Collection Slice
 *
 * - **API ID**: `toggles`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CollectionSliceToggles = prismic.SharedSliceVariation<"toggles", Simplify<CollectionSliceTogglesPrimary>, never>;

/**
 * Primary content in *Collection → FAQ → Primary*
 */
export interface CollectionSliceFaqPrimary {
	/**
	 * Label field in *Collection → FAQ → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.faq.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → FAQ → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Main Heading
	 * - **API ID Path**: collection.faq.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Collection → FAQ → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Introduce the Collection
	 * - **API ID Path**: collection.faq.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Background Color field in *Collection → FAQ → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: collection.faq.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Items field in *Collection → FAQ → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.faq.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<CollectionSliceFaqPrimaryItemsItem>>;
}

/**
 * FAQ variation for Collection Slice
 *
 * - **API ID**: `faq`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CollectionSliceFaq = prismic.SharedSliceVariation<"faq", Simplify<CollectionSliceFaqPrimary>, never>;

/**
 * Primary content in *Collection → Previews → Primary*
 */
export interface CollectionSlicePreviewsPrimary {
	/**
	 * Label field in *Collection → Previews → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.previews.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → Previews → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Main Heading
	 * - **API ID Path**: collection.previews.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Collection → Previews → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Introduce the Collection
	 * - **API ID Path**: collection.previews.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Columns field in *Collection → Previews → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.previews.primary.cols
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	cols: prismic.SelectField<"1" | "2" | "3" | "4" | "5" | "6">;
	
	/**
	 * Background Color field in *Collection → Previews → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: collection.previews.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Items field in *Collection → Previews → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.previews.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<CollectionSlicePreviewsPrimaryItemsItem>>;
}

/**
 * Previews variation for Collection Slice
 *
 * - **API ID**: `previews`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CollectionSlicePreviews = prismic.SharedSliceVariation<"previews", Simplify<CollectionSlicePreviewsPrimary>, never>;

/**
 * Primary content in *Collection → Popovers → Primary*
 */
export interface CollectionSlicePopoversPrimary {
	/**
	 * Label field in *Collection → Popovers → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.popovers.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → Popovers → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Main Heading
	 * - **API ID Path**: collection.popovers.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Collection → Popovers → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Introduce the Collection
	 * - **API ID Path**: collection.popovers.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Background Color field in *Collection → Popovers → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: collection.popovers.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Columns field in *Collection → Popovers → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.popovers.primary.cols
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	cols: prismic.SelectField<"1" | "2" | "3" | "4" | "5" | "6">;
	
	/**
	 * Items field in *Collection → Popovers → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.popovers.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<CollectionSlicePopoversPrimaryItemsItem>>;
}

/**
 * Popovers variation for Collection Slice
 *
 * - **API ID**: `popovers`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CollectionSlicePopovers = prismic.SharedSliceVariation<"popovers", Simplify<CollectionSlicePopoversPrimary>, never>;

/**
 * Primary content in *Collection → Alpha Groups → Primary*
 */
export interface CollectionSliceAlphaPrimary {
	/**
	 * Label field in *Collection → Alpha Groups → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.alpha.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → Alpha Groups → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Main Heading
	 * - **API ID Path**: collection.alpha.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Collection → Alpha Groups → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Introduce the Collection
	 * - **API ID Path**: collection.alpha.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Columns field in *Collection → Alpha Groups → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.alpha.primary.cols
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	cols: prismic.SelectField<"1" | "2" | "3" | "4" | "5" | "6">;
	
	/**
	 * Background Color field in *Collection → Alpha Groups → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: collection.alpha.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Featured field in *Collection → Alpha Groups → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.alpha.primary.featured[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	featured: prismic.GroupField<Simplify<CollectionSliceAlphaPrimaryFeaturedItem>>;
	
	/**
	 * Items field in *Collection → Alpha Groups → Primary*
	 *
	 * - **Field Type**: Table
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.alpha.primary.items
	 * - **Documentation**: https://prismic.io/docs/fields/table
	 */
	items: prismic.TableField;
}

/**
 * Alpha Groups variation for Collection Slice
 *
 * - **API ID**: `alpha`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CollectionSliceAlpha = prismic.SharedSliceVariation<"alpha", Simplify<CollectionSliceAlphaPrimary>, never>;

/**
 * Primary content in *Collection → Highlight → Primary*
 */
export interface CollectionSliceHighlightPrimary {
	/**
	 * Image field in *Collection → Highlight → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.highlight.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"blur">;
	
	/**
	 * Label field in *Collection → Highlight → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.highlight.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Collection → Highlight → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Main Heading
	 * - **API ID Path**: collection.highlight.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Collection → Highlight → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Introduce the Collection
	 * - **API ID Path**: collection.highlight.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Background Color field in *Collection → Highlight → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: collection.highlight.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Items field in *Collection → Highlight → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: collection.highlight.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<CollectionSliceHighlightPrimaryItemsItem>>;
}

/**
 * Highlight variation for Collection Slice
 *
 * - **API ID**: `highlight`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CollectionSliceHighlight = prismic.SharedSliceVariation<"highlight", Simplify<CollectionSliceHighlightPrimary>, never>;

/**
 * Slice variation for *Collection*
 */
type CollectionSliceVariation = CollectionSliceDefault | CollectionSliceCards | CollectionSliceList | CollectionSliceColumns | CollectionSliceFeatured | CollectionSliceToggles | CollectionSliceFaq | CollectionSlicePreviews | CollectionSlicePopovers | CollectionSliceAlpha | CollectionSliceHighlight

/**
 * Collection Shared Slice
 *
 * - **API ID**: `collection`
 * - **Description**: Collection
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CollectionSlice = prismic.SharedSlice<"collection", CollectionSliceVariation>;

/**
 * Primary content in *Content → Thread → Primary*
 */
export interface ContentSliceDefaultPrimary {
	/**
	 * Label field in *Content → Thread → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.default.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Content → Thread → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Content Body field in *Content → Thread → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Background Color field in *Content → Thread → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: content.default.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Magazine Columns field in *Content → Thread → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: content.default.primary.flow
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	flow: prismic.BooleanField;
	
	/**
	 * Links field in *Content → Thread → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.default.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
}

/**
 * Thread variation for Content Slice
 *
 * - **API ID**: `default`
 * - **Description**: Content
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContentSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ContentSliceDefaultPrimary>, never>;

/**
 * Primary content in *Content → Split Image → Primary*
 */
export interface ContentSliceSplitPrimary {
	/**
	 * Featured Image field in *Content → Split Image → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.split.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<never>;
	
	/**
	 * Label field in *Content → Split Image → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.split.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Content → Split Image → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.split.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Content Body field in *Content → Split Image → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.split.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Content Position field in *Content → Split Image → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Right
	 * - **API ID Path**: content.split.primary.position
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	position: prismic.SelectField<"Right" | "Left", "filled">;
	
	/**
	 * Background Color field in *Content → Split Image → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: content.split.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Links field in *Content → Split Image → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.split.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
}

/**
 * Split Image variation for Content Slice
 *
 * - **API ID**: `split`
 * - **Description**: Content
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContentSliceSplit = prismic.SharedSliceVariation<"split", Simplify<ContentSliceSplitPrimary>, never>;

/**
 * Primary content in *Content → Split Thread → Primary*
 */
export interface ContentSliceSplitProsePrimary {
	/**
	 * Label field in *Content → Split Thread → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.splitProse.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Content → Split Thread → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.splitProse.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Content Body field in *Content → Split Thread → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.splitProse.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Title Position field in *Content → Split Thread → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Left
	 * - **API ID Path**: content.splitProse.primary.position
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	position: prismic.SelectField<"Left" | "Right", "filled">;
	
	/**
	 * Body Position field in *Content → Split Thread → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Label
	 * - **API ID Path**: content.splitProse.primary.group
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	group: prismic.SelectField<"Label" | "Title" | "Body", "filled">;
	
	/**
	 * Background Color field in *Content → Split Thread → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: content.splitProse.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Links field in *Content → Split Thread → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.splitProse.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
}

/**
 * Split Thread variation for Content Slice
 *
 * - **API ID**: `splitProse`
 * - **Description**: Content
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContentSliceSplitProse = prismic.SharedSliceVariation<"splitProse", Simplify<ContentSliceSplitProsePrimary>, never>;

/**
 * Primary content in *Content → Feature → Primary*
 */
export interface ContentSliceFeaturePrimary {
	/**
	 * Image field in *Content → Feature → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.feature.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"lg" | "md" | "sm" | "blur">;
	
	/**
	 * Label field in *Content → Feature → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Subtitle
	 * - **API ID Path**: content.feature.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Content → Feature → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: content.feature.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Content Body field in *Content → Feature → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Body
	 * - **API ID Path**: content.feature.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *Content → Feature → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.feature.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
	
	/**
	 * Content Position field in *Content → Feature → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Right
	 * - **API ID Path**: content.feature.primary.position
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	position: prismic.SelectField<"Right" | "Left", "filled">;
	
	/**
	 * Accent Color field in *Content → Feature → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: content.feature.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Close Accent field in *Content → Feature → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: content.feature.primary.close
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	close: prismic.BooleanField;
}

/**
 * Feature variation for Content Slice
 *
 * - **API ID**: `feature`
 * - **Description**: Content
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContentSliceFeature = prismic.SharedSliceVariation<"feature", Simplify<ContentSliceFeaturePrimary>, never>;

/**
 * Primary content in *Content → Banner → Primary*
 */
export interface ContentSliceBannerPrimary {
	/**
	 * Label field in *Content → Banner → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Subtitle
	 * - **API ID Path**: content.banner.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Content → Banner → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: content.banner.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Content Body field in *Content → Banner → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Body
	 * - **API ID Path**: content.banner.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Overlay Color field in *Content → Banner → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Indigo
	 * - **API ID Path**: content.banner.primary.overlay
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	overlay: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Accent Color field in *Content → Banner → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: content.banner.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Image field in *Content → Banner → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.banner.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<never>;
	
	/**
	 * Links field in *Content → Banner → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.banner.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
}

/**
 * Banner variation for Content Slice
 *
 * - **API ID**: `banner`
 * - **Description**: Content
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContentSliceBanner = prismic.SharedSliceVariation<"banner", Simplify<ContentSliceBannerPrimary>, never>;

/**
 * Primary content in *Content → Statement → Primary*
 */
export interface ContentSliceStatementPrimary {
	/**
	 * Image field in *Content → Statement → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.statement.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"lg" | "md" | "sm" | "blur">;
	
	/**
	 * Label field in *Content → Statement → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Subtitle
	 * - **API ID Path**: content.statement.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Content → Statement → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Title
	 * - **API ID Path**: content.statement.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Content Body field in *Content → Statement → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Body
	 * - **API ID Path**: content.statement.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Content Position field in *Content → Statement → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Right
	 * - **API ID Path**: content.statement.primary.position
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	position: prismic.SelectField<"Right" | "Left", "filled">;
	
	/**
	 * Accent Color field in *Content → Statement → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: content.statement.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Transition Color field in *Content → Statement → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: content.statement.primary.transition
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	transition: prismic.BooleanField;
	
	/**
	 * Close Accent field in *Content → Statement → Primary*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: content.statement.primary.close
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	close: prismic.BooleanField;
	
	/**
	 * Links field in *Content → Statement → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: content.statement.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
}

/**
 * Statement variation for Content Slice
 *
 * - **API ID**: `statement`
 * - **Description**: Content
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContentSliceStatement = prismic.SharedSliceVariation<"statement", Simplify<ContentSliceStatementPrimary>, never>;

/**
 * Slice variation for *Content*
 */
type ContentSliceVariation = ContentSliceDefault | ContentSliceSplit | ContentSliceSplitProse | ContentSliceFeature | ContentSliceBanner | ContentSliceStatement

/**
 * Content Shared Slice
 *
 * - **API ID**: `content`
 * - **Description**: Content Body
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContentSlice = prismic.SharedSlice<"content", ContentSliceVariation>;

/**
 * Item in *Feed → Feed Grid → Primary → Dynamic Feed Data*
 */
export interface FeedSliceDefaultPrimaryFeedItem {
	/**
	 * Type field in *Feed → Feed Grid → Primary → Dynamic Feed Data*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Posts
	 * - **API ID Path**: feed.default.primary.feed[].type
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	type: prismic.SelectField<"Posts" | "Team" | "Locations", "filled">;
	
	/**
	 * Tags field in *Feed → Feed Grid → Primary → Dynamic Feed Data*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: (Optional) Filter results by tag
	 * - **API ID Path**: feed.default.primary.feed[].tags
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tags: prismic.KeyTextField;
}

/**
 * Item in *Feed → Info List → Primary → Dynamic Feed Data*
 */
export interface FeedSliceListPrimaryFeedItem {
	/**
	 * Type field in *Feed → Info List → Primary → Dynamic Feed Data*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Posts
	 * - **API ID Path**: feed.list.primary.feed[].type
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	type: prismic.SelectField<"Posts" | "Team" | "Locations", "filled">;
	
	/**
	 * Tags field in *Feed → Info List → Primary → Dynamic Feed Data*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: (Optional) Filter results by tag
	 * - **API ID Path**: feed.list.primary.feed[].tags
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tags: prismic.KeyTextField;
}

/**
 * Item in *Feed → Featured Posts → Primary → Dynamic Feed Data*
 */
export interface FeedSliceFeaturedPrimaryItemsItem {
	/**
	 * Item field in *Feed → Featured Posts → Primary → Dynamic Feed Data*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.featured.primary.items[].item
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	item: prismic.ContentRelationshipField<"location"> | prismic.ContentRelationshipField<"post">;
}

/**
 * Primary content in *Feed → Feed Grid → Primary*
 */
export interface FeedSliceDefaultPrimary {
	/**
	 * Label field in *Feed → Feed Grid → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.default.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Feed → Feed Grid → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Content Body field in *Feed → Feed Grid → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Link field in *Feed → Feed Grid → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.default.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.LinkField<string, string, unknown, prismic.FieldState, "Default" | "Call to Action">;
	
	/**
	 * Background Color field in *Feed → Feed Grid → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.default.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White">;
	
	/**
	 * Columns field in *Feed → Feed Grid → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.default.primary.cols
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	cols: prismic.SelectField<"1" | "2" | "3" | "4" | "5" | "6">;
	
	/**
	 * Dynamic Feed Data field in *Feed → Feed Grid → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.default.primary.feed[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	feed: prismic.GroupField<Simplify<FeedSliceDefaultPrimaryFeedItem>>;
}

/**
 * Feed Grid variation for Feed Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FeedSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FeedSliceDefaultPrimary>, never>;

/**
 * Primary content in *Feed → Info List → Primary*
 */
export interface FeedSliceListPrimary {
	/**
	 * Image field in *Feed → Info List → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.list.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<never>;
	
	/**
	 * Label field in *Feed → Info List → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.list.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Feed → Info List → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.list.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Content Body field in *Feed → Info List → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.list.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Link field in *Feed → Info List → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: Call to Action
	 * - **API ID Path**: feed.list.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.LinkField<string, string, unknown, prismic.FieldState, "Default" | "Call To Action">;
	
	/**
	 * Background Color field in *Feed → Info List → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.list.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White">;
	
	/**
	 * Dynamic Feed Data field in *Feed → Info List → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.list.primary.feed[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	feed: prismic.GroupField<Simplify<FeedSliceListPrimaryFeedItem>>;
}

/**
 * Info List variation for Feed Slice
 *
 * - **API ID**: `list`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FeedSliceList = prismic.SharedSliceVariation<"list", Simplify<FeedSliceListPrimary>, never>;

/**
 * Primary content in *Feed → Featured Posts → Primary*
 */
export interface FeedSliceFeaturedPrimary {
	/**
	 * Label field in *Feed → Featured Posts → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.featured.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Feed → Featured Posts → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.featured.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Content Body field in *Feed → Featured Posts → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.featured.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Background Color field in *Feed → Featured Posts → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.featured.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White">;
	
	/**
	 * Link field in *Feed → Featured Posts → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: Link to related page or resource
	 * - **API ID Path**: feed.featured.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.LinkField<string, string, unknown, prismic.FieldState, "Default" | "Call to Action">;
	
	/**
	 * Dynamic Feed Data field in *Feed → Featured Posts → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.featured.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<FeedSliceFeaturedPrimaryItemsItem>>;
}

/**
 * Featured Posts variation for Feed Slice
 *
 * - **API ID**: `featured`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FeedSliceFeatured = prismic.SharedSliceVariation<"featured", Simplify<FeedSliceFeaturedPrimary>, never>;

/**
 * Primary content in *Feed → Team → Primary*
 */
export interface FeedSliceTeamPrimary {
	/**
	 * Title field in *Feed → Team → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.team.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Content Body field in *Feed → Team → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.team.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Background Color field in *Feed → Team → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.team.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White">;
	
	/**
	 * Team Group field in *Feed → Team → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Doctor
	 * - **API ID Path**: feed.team.primary.team
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	team: prismic.SelectField<"Doctor" | "Provider" | "Staff", "filled">;
	
	/**
	 * Columns field in *Feed → Team → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: feed.team.primary.cols
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	cols: prismic.SelectField<"1" | "2" | "3" | "4">;
}

/**
 * Team variation for Feed Slice
 *
 * - **API ID**: `team`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FeedSliceTeam = prismic.SharedSliceVariation<"team", Simplify<FeedSliceTeamPrimary>, never>;

/**
 * Slice variation for *Feed*
 */
type FeedSliceVariation = FeedSliceDefault | FeedSliceList | FeedSliceFeatured | FeedSliceTeam

/**
 * Feed Shared Slice
 *
 * - **API ID**: `feed`
 * - **Description**: Feed
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FeedSlice = prismic.SharedSlice<"feed", FeedSliceVariation>;

/**
 * Item in *FormIntake → Default → Primary → Info*
 */
export interface FormIntakeSliceDefaultPrimaryItemsItem {
	/**
	 * Link Label field in *FormIntake → Default → Primary → Info*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.default.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Link field in *FormIntake → Default → Primary → Info*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.default.primary.items[].links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
}

/**
 * Item in *FormIntake → Default → Primary → Fields*
 */
export interface FormIntakeSliceDefaultPrimaryFieldsItem {
	/**
	 * Type field in *FormIntake → Default → Primary → Fields*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: text
	 * - **API ID Path**: form_intake.default.primary.fields[].type
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	type: prismic.SelectField<"text" | "textarea" | "select" | "checkbox", "filled">;
	
	/**
	 * Label field in *FormIntake → Default → Primary → Fields*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Field label
	 * - **API ID Path**: form_intake.default.primary.fields[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Placeholder field in *FormIntake → Default → Primary → Fields*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.default.primary.fields[].placeholder
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	placeholder: prismic.KeyTextField;
	
	/**
	 * Options — Manual field in *FormIntake → Default → Primary → Fields*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Select Dropdown Field Options
	 * - **API ID Path**: form_intake.default.primary.fields[].options
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	options: prismic.KeyTextField;
	
	/**
	 * Required field in *FormIntake → Default → Primary → Fields*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: form_intake.default.primary.fields[].required
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	required: prismic.BooleanField;
	
	/**
	 * Unique ID (Optional) field in *FormIntake → Default → Primary → Fields*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.default.primary.fields[].uid
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	uid: prismic.KeyTextField;
}

/**
 * Item in *FormIntake → Intake → Primary → Info*
 */
export interface FormIntakeSliceIntakePrimaryItemsItem {
	/**
	 * Link Label field in *FormIntake → Intake → Primary → Info*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.intake.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Link field in *FormIntake → Intake → Primary → Info*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.intake.primary.items[].links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
}

/**
 * Item in *FormIntake → Intake → Primary → Fields*
 */
export interface FormIntakeSliceIntakePrimaryFieldsItem {
	/**
	 * Type field in *FormIntake → Intake → Primary → Fields*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: text
	 * - **API ID Path**: form_intake.intake.primary.fields[].type
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	type: prismic.SelectField<"text" | "textarea" | "select" | "checkbox" | "file", "filled">;
	
	/**
	 * Label field in *FormIntake → Intake → Primary → Fields*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Field label
	 * - **API ID Path**: form_intake.intake.primary.fields[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Placeholder field in *FormIntake → Intake → Primary → Fields*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.intake.primary.fields[].placeholder
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	placeholder: prismic.KeyTextField;
	
	/**
	 * Options — Manual field in *FormIntake → Intake → Primary → Fields*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Select Dropdown Field Options
	 * - **API ID Path**: form_intake.intake.primary.fields[].options
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	options: prismic.KeyTextField;
	
	/**
	 * Required field in *FormIntake → Intake → Primary → Fields*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: form_intake.intake.primary.fields[].required
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	required: prismic.BooleanField;
	
	/**
	 * Stretch Field field in *FormIntake → Intake → Primary → Fields*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: true
	 * - **API ID Path**: form_intake.intake.primary.fields[].stretch
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	stretch: prismic.BooleanField;
	
	/**
	 * Unique ID (Optional) field in *FormIntake → Intake → Primary → Fields*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.intake.primary.fields[].uid
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	uid: prismic.KeyTextField;
}

/**
 * Primary content in *FormIntake → Default → Primary*
 */
export interface FormIntakeSliceDefaultPrimary {
	/**
	 * Title field in *FormIntake → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtitle field in *FormIntake → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.default.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Body field in *FormIntake → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Info field in *FormIntake → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<FormIntakeSliceDefaultPrimaryItemsItem>>;
	
	/**
	 * Fields field in *FormIntake → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.default.primary.fields[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	fields: prismic.GroupField<Simplify<FormIntakeSliceDefaultPrimaryFieldsItem>>;
}

/**
 * Default variation for FormIntake Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FormIntakeSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FormIntakeSliceDefaultPrimary>, never>;

/**
 * Primary content in *FormIntake → Intake → Primary*
 */
export interface FormIntakeSliceIntakePrimary {
	/**
	 * Title field in *FormIntake → Intake → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.intake.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Subtitle field in *FormIntake → Intake → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.intake.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Body field in *FormIntake → Intake → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.intake.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Info field in *FormIntake → Intake → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.intake.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<FormIntakeSliceIntakePrimaryItemsItem>>;
	
	/**
	 * Fields field in *FormIntake → Intake → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: form_intake.intake.primary.fields[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	fields: prismic.GroupField<Simplify<FormIntakeSliceIntakePrimaryFieldsItem>>;
}

/**
 * Intake variation for FormIntake Slice
 *
 * - **API ID**: `intake`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FormIntakeSliceIntake = prismic.SharedSliceVariation<"intake", Simplify<FormIntakeSliceIntakePrimary>, never>;

/**
 * Slice variation for *FormIntake*
 */
type FormIntakeSliceVariation = FormIntakeSliceDefault | FormIntakeSliceIntake

/**
 * FormIntake Shared Slice
 *
 * - **API ID**: `form_intake`
 * - **Description**: FormIntake
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FormIntakeSlice = prismic.SharedSlice<"form_intake", FormIntakeSliceVariation>;

/**
 * Primary content in *Hero → Default → Primary*
 */
export interface HeroSliceDefaultPrimary {
	/**
	 * Image field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"lg" | "md" | "sm" | "blur">;
	
	/**
	 * Label field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Main Headline field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
	
	/**
	 * Background Color field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: hero.default.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Image Anchor field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Center
	 * - **API ID Path**: hero.default.primary.imgOrigin
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	imgOrigin: prismic.SelectField<"Center" | "Top" | "Bottom", "filled">;
}

/**
 * Default variation for Hero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Hero
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<HeroSliceDefaultPrimary>, never>;

/**
 * Primary content in *Hero → Lead → Primary*
 */
export interface HeroSliceLeadPrimary {
	/**
	 * Image field in *Hero → Lead → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.lead.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"lg" | "md" | "md" | "blur">;
	
	/**
	 * Label field in *Hero → Lead → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.lead.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Main Headline field in *Hero → Lead → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.lead.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Hero → Lead → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.lead.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *Hero → Lead → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.lead.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
	
	/**
	 * Background Color field in *Hero → Lead → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: hero.lead.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
}

/**
 * Lead variation for Hero Slice
 *
 * - **API ID**: `lead`
 * - **Description**: Hero
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceLead = prismic.SharedSliceVariation<"lead", Simplify<HeroSliceLeadPrimary>, never>;

/**
 * Primary content in *Hero → Layered → Primary*
 */
export interface HeroSliceLayeredPrimary {
	/**
	 * Image field in *Hero → Layered → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.layered.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"lg" | "md" | "sm" | "blur">;
	
	/**
	 * Label field in *Hero → Layered → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.layered.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Main Headline field in *Hero → Layered → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.layered.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Hero → Layered → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.layered.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *Hero → Layered → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.layered.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
	
	/**
	 * Background Color field in *Hero → Layered → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: hero.layered.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Transition Color field in *Hero → Layered → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: hero.layered.primary.accent
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	accent: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
}

/**
 * Layered variation for Hero Slice
 *
 * - **API ID**: `layered`
 * - **Description**: Hero
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceLayered = prismic.SharedSliceVariation<"layered", Simplify<HeroSliceLayeredPrimary>, never>;

/**
 * Primary content in *Hero → Split → Primary*
 */
export interface HeroSliceSplitPrimary {
	/**
	 * Image field in *Hero → Split → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.split.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"md" | "sm" | "blur">;
	
	/**
	 * Label field in *Hero → Split → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.split.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Main Headline field in *Hero → Split → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.split.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Hero → Split → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.split.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *Hero → Split → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.split.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
	
	/**
	 * Background Color field in *Hero → Split → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: hero.split.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Size field in *Hero → Split → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Default
	 * - **API ID Path**: hero.split.primary.size
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	size: prismic.SelectField<"Default" | "X Small" | "Small" | "Large" | "Fullscreen", "filled">;
}

/**
 * Split variation for Hero Slice
 *
 * - **API ID**: `split`
 * - **Description**: Hero
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceSplit = prismic.SharedSliceVariation<"split", Simplify<HeroSliceSplitPrimary>, never>;

/**
 * Primary content in *Hero → Highlight → Primary*
 */
export interface HeroSliceHighlightPrimary {
	/**
	 * Image field in *Hero → Highlight → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.highlight.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"md" | "sm" | "blur">;
	
	/**
	 * Label field in *Hero → Highlight → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.highlight.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Main Headline field in *Hero → Highlight → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.highlight.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Hero → Highlight → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.highlight.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *Hero → Highlight → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.highlight.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
	
	/**
	 * Background Color field in *Hero → Highlight → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: hero.highlight.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Size field in *Hero → Highlight → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Default
	 * - **API ID Path**: hero.highlight.primary.size
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	size: prismic.SelectField<"Default" | "Small" | "Large" | "Fullscreen", "filled">;
}

/**
 * Highlight variation for Hero Slice
 *
 * - **API ID**: `highlight`
 * - **Description**: Hero
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceHighlight = prismic.SharedSliceVariation<"highlight", Simplify<HeroSliceHighlightPrimary>, never>;

/**
 * Primary content in *Hero → Contained → Primary*
 */
export interface HeroSliceContainedPrimary {
	/**
	 * Image field in *Hero → Contained → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.contained.primary.img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"md" | "sm" | "blur">;
	
	/**
	 * Label field in *Hero → Contained → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.contained.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Main Headline field in *Hero → Contained → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.contained.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Hero → Contained → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.contained.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Links field in *Hero → Contained → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.contained.primary.links
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	links: prismic.Repeatable<prismic.LinkField<string, string, unknown, prismic.FieldState, never>>;
	
	/**
	 * Background Color field in *Hero → Contained → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: hero.contained.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Size field in *Hero → Contained → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Default
	 * - **API ID Path**: hero.contained.primary.size
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	size: prismic.SelectField<"Default" | "X Small" | "Small" | "Large" | "X Large", "filled">;
}

/**
 * Contained variation for Hero Slice
 *
 * - **API ID**: `contained`
 * - **Description**: Hero
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceContained = prismic.SharedSliceVariation<"contained", Simplify<HeroSliceContainedPrimary>, never>;

/**
 * Slice variation for *Hero*
 */
type HeroSliceVariation = HeroSliceDefault | HeroSliceLead | HeroSliceLayered | HeroSliceSplit | HeroSliceHighlight | HeroSliceContained

/**
 * Hero Shared Slice
 *
 * - **API ID**: `hero`
 * - **Description**: Hero
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSlice = prismic.SharedSlice<"hero", HeroSliceVariation>;

/**
 * Item in *Interactive → Spread → Primary → Items*
 */
export interface InteractiveSliceDefaultPrimaryItemsItem {
	/**
	 * Image field in *Interactive → Spread → Primary → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.default.primary.items[].img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"lg" | "sm" | "blur">;
	
	/**
	 * Label field in *Interactive → Spread → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.default.primary.items[].subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Interactive → Spread → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.default.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *Interactive → Spread → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.default.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Link field in *Interactive → Spread → Primary → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.default.primary.items[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *Interactive → Panels → Primary → Items*
 */
export interface InteractiveSlicePanelsPrimaryItemsItem {
	/**
	 * Image field in *Interactive → Panels → Primary → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.panels.primary.items[].img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"blur">;
	
	/**
	 * Label field in *Interactive → Panels → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.panels.primary.items[].subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Interactive → Panels → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.panels.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *Interactive → Panels → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.panels.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Link field in *Interactive → Panels → Primary → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.panels.primary.items[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *Interactive → Stack → Primary → Items*
 */
export interface InteractiveSliceStackPrimaryItemsItem {
	/**
	 * Image field in *Interactive → Stack → Primary → Items*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.stack.primary.items[].img
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	img: prismic.ImageField<"lg" | "sm" | "blur">;
	
	/**
	 * Label field in *Interactive → Stack → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.stack.primary.items[].subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Interactive → Stack → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.stack.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Body field in *Interactive → Stack → Primary → Items*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.stack.primary.items[].body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Link field in *Interactive → Stack → Primary → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.stack.primary.items[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Primary content in *Interactive → Spread → Primary*
 */
export interface InteractiveSliceDefaultPrimary {
	/**
	 * Label field in *Interactive → Spread → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.default.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Interactive → Spread → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Main Heading
	 * - **API ID Path**: interactive.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Interactive → Spread → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Introduce the Collection
	 * - **API ID Path**: interactive.default.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Content Position field in *Interactive → Spread → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Right
	 * - **API ID Path**: interactive.default.primary.position
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	position: prismic.SelectField<"Right" | "Left", "filled">;
	
	/**
	 * Background Color field in *Interactive → Spread → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: interactive.default.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Items field in *Interactive → Spread → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<InteractiveSliceDefaultPrimaryItemsItem>>;
}

/**
 * Spread variation for Interactive Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type InteractiveSliceDefault = prismic.SharedSliceVariation<"default", Simplify<InteractiveSliceDefaultPrimary>, never>;

/**
 * Primary content in *Interactive → Panels → Primary*
 */
export interface InteractiveSlicePanelsPrimary {
	/**
	 * Label field in *Interactive → Panels → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.panels.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Interactive → Panels → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Main Heading
	 * - **API ID Path**: interactive.panels.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Interactive → Panels → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Introduce the Collection
	 * - **API ID Path**: interactive.panels.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Content Position field in *Interactive → Panels → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Right
	 * - **API ID Path**: interactive.panels.primary.position
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	position: prismic.SelectField<"Right" | "Left", "filled">;
	
	/**
	 * Background Color field in *Interactive → Panels → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: interactive.panels.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Items field in *Interactive → Panels → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.panels.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<InteractiveSlicePanelsPrimaryItemsItem>>;
}

/**
 * Panels variation for Interactive Slice
 *
 * - **API ID**: `panels`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type InteractiveSlicePanels = prismic.SharedSliceVariation<"panels", Simplify<InteractiveSlicePanelsPrimary>, never>;

/**
 * Primary content in *Interactive → Stack → Primary*
 */
export interface InteractiveSliceStackPrimary {
	/**
	 * Label field in *Interactive → Stack → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.stack.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * Title field in *Interactive → Stack → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Main Heading
	 * - **API ID Path**: interactive.stack.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Intro Content field in *Interactive → Stack → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Introduce the Collection
	 * - **API ID Path**: interactive.stack.primary.body
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Content Position field in *Interactive → Stack → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Right
	 * - **API ID Path**: interactive.stack.primary.position
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	position: prismic.SelectField<"Right" | "Left", "filled">;
	
	/**
	 * Background Color field in *Interactive → Stack → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: None
	 * - **API ID Path**: interactive.stack.primary.color
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	color: prismic.SelectField<"None" | "Indigo 50" | "Indigo 100" | "Indigo 200" | "Indigo 700" | "Indigo 800" | "Indigo 900" | "Slate 50" | "Slate 100" | "Slate 200" | "Zinc 100" | "Zinc 200" | "Blue" | "Green" | "Red" | "White", "filled">;
	
	/**
	 * Items field in *Interactive → Stack → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: interactive.stack.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<InteractiveSliceStackPrimaryItemsItem>>;
}

/**
 * Stack variation for Interactive Slice
 *
 * - **API ID**: `stack`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type InteractiveSliceStack = prismic.SharedSliceVariation<"stack", Simplify<InteractiveSliceStackPrimary>, never>;

/**
 * Slice variation for *Interactive*
 */
type InteractiveSliceVariation = InteractiveSliceDefault | InteractiveSlicePanels | InteractiveSliceStack

/**
 * Interactive Shared Slice
 *
 * - **API ID**: `interactive`
 * - **Description**: Interactive
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type InteractiveSlice = prismic.SharedSlice<"interactive", InteractiveSliceVariation>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			LocationDocument,
			LocationDocumentData,
			LocationDocumentDataSlicesSlice,
			LocationDocumentDataFaxesItem,
			PageDocument,
			PageDocumentData,
			PageDocumentDataSlicesSlice,
			PostDocument,
			PostDocumentData,
			PostDocumentDataSlicesSlice,
			TeamDocument,
			TeamDocumentData,
			TeamDocumentDataSlicesSlice,
			TeamDocumentDataLocationsItem,
			AllDocumentTypes,
			CallToActionSlice,
			CallToActionSliceDefaultPrimaryItemsItem,
			CallToActionSliceDefaultPrimary,
			CallToActionSliceSplitPrimaryItemsItem,
			CallToActionSliceSplitPrimary,
			CallToActionSliceVariation,
			CallToActionSliceDefault,
			CallToActionSliceSplit,
			CollectionSlice,
			CollectionSliceDefaultPrimaryItemsItem,
			CollectionSliceDefaultPrimary,
			CollectionSliceCardsPrimaryItemsItem,
			CollectionSliceCardsPrimary,
			CollectionSliceListPrimaryItemsItem,
			CollectionSliceListPrimary,
			CollectionSliceColumnsPrimaryItemsItem,
			CollectionSliceColumnsPrimary,
			CollectionSliceFeaturedPrimaryItemsItem,
			CollectionSliceFeaturedPrimary,
			CollectionSliceTogglesPrimaryItemsItem,
			CollectionSliceTogglesPrimary,
			CollectionSliceFaqPrimaryItemsItem,
			CollectionSliceFaqPrimary,
			CollectionSlicePreviewsPrimaryItemsItem,
			CollectionSlicePreviewsPrimary,
			CollectionSlicePopoversPrimaryItemsItem,
			CollectionSlicePopoversPrimary,
			CollectionSliceAlphaPrimaryFeaturedItem,
			CollectionSliceAlphaPrimary,
			CollectionSliceHighlightPrimaryItemsItem,
			CollectionSliceHighlightPrimary,
			CollectionSliceVariation,
			CollectionSliceDefault,
			CollectionSliceCards,
			CollectionSliceList,
			CollectionSliceColumns,
			CollectionSliceFeatured,
			CollectionSliceToggles,
			CollectionSliceFaq,
			CollectionSlicePreviews,
			CollectionSlicePopovers,
			CollectionSliceAlpha,
			CollectionSliceHighlight,
			ContentSlice,
			ContentSliceDefaultPrimary,
			ContentSliceSplitPrimary,
			ContentSliceSplitProsePrimary,
			ContentSliceFeaturePrimary,
			ContentSliceBannerPrimary,
			ContentSliceStatementPrimary,
			ContentSliceVariation,
			ContentSliceDefault,
			ContentSliceSplit,
			ContentSliceSplitProse,
			ContentSliceFeature,
			ContentSliceBanner,
			ContentSliceStatement,
			FeedSlice,
			FeedSliceDefaultPrimaryFeedItem,
			FeedSliceDefaultPrimary,
			FeedSliceListPrimaryFeedItem,
			FeedSliceListPrimary,
			FeedSliceFeaturedPrimaryItemsItem,
			FeedSliceFeaturedPrimary,
			FeedSliceTeamPrimary,
			FeedSliceVariation,
			FeedSliceDefault,
			FeedSliceList,
			FeedSliceFeatured,
			FeedSliceTeam,
			FormIntakeSlice,
			FormIntakeSliceDefaultPrimaryItemsItem,
			FormIntakeSliceDefaultPrimaryFieldsItem,
			FormIntakeSliceDefaultPrimary,
			FormIntakeSliceIntakePrimaryItemsItem,
			FormIntakeSliceIntakePrimaryFieldsItem,
			FormIntakeSliceIntakePrimary,
			FormIntakeSliceVariation,
			FormIntakeSliceDefault,
			FormIntakeSliceIntake,
			HeroSlice,
			HeroSliceDefaultPrimary,
			HeroSliceLeadPrimary,
			HeroSliceLayeredPrimary,
			HeroSliceSplitPrimary,
			HeroSliceHighlightPrimary,
			HeroSliceContainedPrimary,
			HeroSliceVariation,
			HeroSliceDefault,
			HeroSliceLead,
			HeroSliceLayered,
			HeroSliceSplit,
			HeroSliceHighlight,
			HeroSliceContained,
			InteractiveSlice,
			InteractiveSliceDefaultPrimaryItemsItem,
			InteractiveSliceDefaultPrimary,
			InteractiveSlicePanelsPrimaryItemsItem,
			InteractiveSlicePanelsPrimary,
			InteractiveSliceStackPrimaryItemsItem,
			InteractiveSliceStackPrimary,
			InteractiveSliceVariation,
			InteractiveSliceDefault,
			InteractiveSlicePanels,
			InteractiveSliceStack
		}
	}
}