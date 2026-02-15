import { PageMetadata } from "@/types";

const setMetaTag = (name: string, content: string, property?: string) => {
  const selector = property
    ? `meta[property="${property}"]`
    : `meta[name="${name}"]`;

  let tag = document.querySelector(selector);

  if (!tag) {
    tag = document.createElement("meta");
    if (property) {
      tag.setAttribute("property", property);
    } else {
      tag.setAttribute("name", name);
    }
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);
};

export const buildPageMetadata = (metadata: PageMetadata) => ({
  ...metadata,
  keywords: metadata.keywords.filter(Boolean),
});

export const applyPageMetadata = (metadata: PageMetadata) => {
  document.title = metadata.title;
  setMetaTag("description", metadata.description);
  setMetaTag("keywords", metadata.keywords.join(", "));
  setMetaTag("og:title", metadata.title, "og:title");
  setMetaTag("og:description", metadata.description, "og:description");
};
