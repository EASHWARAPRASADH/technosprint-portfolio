import { groq } from "next-sanity";

export const projectsQuery = groq`
  *[_type == "project"] | order(order asc) {
    _id,
    title,
    "slug": slug.current,
    category,
    description,
    image,
    techStack,
    liveUrl,
    year
  }
`;

export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    category,
    description,
    image,
    techStack,
    liveUrl,
    year
  }
`;

export const settingsQuery = groq`
  *[_type == "settings"][0] {
    title,
    tagline,
    description,
    email,
    socialLinks
  }
`;
