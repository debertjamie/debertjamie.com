import groq from "groq";

const postField = groq`
  _id,
  _createdAt,
  title,
  "slug": slug.current,
  description,
  mainImage {
    "image": asset->url,
    "lqip": asset->metadata.lqip,
    alt,
  },
  isPublished
`;

const noteField = groq`
  _id,
  _createdAt,
  title,
  "slug": slug.current,
  description
`;

export const friendsQuery = groq`*[_type == "friends"] | order(_createdAt asc){
  _id,
  name,
  desc,
  url,
  avatar
}`

export const projectsQuery = groq`*[_type == "project"] | order(_createdAt desc){
  _id, 
  title,
  projectUrl,
  repository,
  date,
  description,
  mainImage {
    "image": asset->url,
    "lqip": asset->metadata.lqip,
    alt,
  },
}`;

export const postsQuery = groq`*[_type == "post" && isPublished == true] | order(coalesce(date, _createdAt) desc){
  ${postField},
  date,
  tags[]-> {
    tag,
    "slug": slug.current,
  },
  "author": author-> {
    name,
    twitterUrl,
  },
  locale,
  body,
}`;

export const notesQuery = groq`*[_type == "notes" && defined(series) && series != ""] | order(series asc, date desc) {
  _id,
  title,
  date,
  slug,
  locale,
  series
}`;

export const singlePostQuery = groq`*[_type == "post" && slug.current == $slug][0]{
  ${postField},
  _updatedAt,
  date,
  tags[]-> {
    tag,
    "slug": slug.current,
  },
  "author": author-> {
    name,
    twitterUrl,
  },
  locale,
  body,
}`;

export const singleNoteQuery = groq`*[_type == "notes" && slug == $slug][0]{
  ${noteField},
  date,
  locale,
  series,
  content
}`;

// Each language has its own document ("now-zh-CN"). Until it has text, the English one ("now") is shown.
export const nowQuery = groq`coalesce(
  *[_id == "now-" + $lang && length(pt::text(content)) > 0][0],
  *[_id == "now"][0]
) {
  "lang": select(_id == "now" => "en", $lang),
  _updatedAt,
  content,
  highlights[] { _key, label, title, note }
}`;
