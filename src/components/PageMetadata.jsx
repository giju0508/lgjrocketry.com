import { origin, pages } from "../content/pages";
import { groups } from "../lib/projectCategories";

export default function PageMetadata({ pathname, group }) {
  const page = pages.find((item) => item.path === pathname);
  if (!page) {
    return (
      <>
        <title>Page not found | LGJ Rocketry</title>
        <meta name="robots" content="noindex" />
      </>
    );
  }

  const filtered = pathname === "/projects" && group !== "all";
  const heading = filtered ? groups[group] : page.heading || page.title;
  const title = pathname === "/" ? heading : heading + " | LGJ Rocketry";
  const url = origin + page.path;
  const image = origin + page.image;
  const alt = page.title + " · " + page.subtitle;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={pathname.startsWith("/projects/") ? "article" : "website"} />
      <meta property="og:site_name" content="LGJ Rocketry" />
      <meta property="og:locale" content={page.locale || "en_US"} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={alt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={alt} />
    </>
  );
}
