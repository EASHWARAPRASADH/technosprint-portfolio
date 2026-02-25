const project = {
    name: "project",
    title: "Project",
    type: "document",
    fields: [
        {
            name: "title",
            title: "Title",
            type: "string",
            validation: (Rule: { required: () => unknown }) => Rule.required(),
        },
        {
            name: "slug",
            title: "Slug",
            type: "slug",
            options: {
                source: "title",
                maxLength: 96,
            },
            validation: (Rule: { required: () => unknown }) => Rule.required(),
        },
        {
            name: "category",
            title: "Category",
            type: "string",
            options: {
                list: [
                    { title: "Web Design", value: "web-design" },
                    { title: "Development", value: "development" },
                    { title: "Branding", value: "branding" },
                    { title: "Mobile App", value: "mobile-app" },
                    { title: "E-Commerce", value: "e-commerce" },
                    { title: "UI/UX", value: "ui-ux" },
                ],
            },
        },
        {
            name: "description",
            title: "Description",
            type: "text",
            rows: 4,
        },
        {
            name: "image",
            title: "Featured Image",
            type: "image",
            options: {
                hotspot: true,
            },
        },
        {
            name: "techStack",
            title: "Tech Stack",
            type: "array",
            of: [{ type: "string" }],
        },
        {
            name: "liveUrl",
            title: "Live URL",
            type: "url",
        },
        {
            name: "year",
            title: "Year",
            type: "string",
        },
        {
            name: "order",
            title: "Display Order",
            type: "number",
        },
    ],
    orderings: [
        {
            title: "Display Order",
            name: "displayOrder",
            by: [{ field: "order", direction: "asc" }],
        },
    ],
};

export default project;
