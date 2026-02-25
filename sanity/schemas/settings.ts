const settings = {
    name: "settings",
    title: "Site Settings",
    type: "document",
    fields: [
        {
            name: "title",
            title: "Site Title",
            type: "string",
        },
        {
            name: "tagline",
            title: "Tagline",
            type: "string",
        },
        {
            name: "description",
            title: "Meta Description",
            type: "text",
        },
        {
            name: "email",
            title: "Contact Email",
            type: "string",
        },
        {
            name: "socialLinks",
            title: "Social Links",
            type: "array",
            of: [
                {
                    type: "object",
                    fields: [
                        { name: "platform", title: "Platform", type: "string" },
                        { name: "url", title: "URL", type: "url" },
                    ],
                },
            ],
        },
    ],
};

export default settings;
