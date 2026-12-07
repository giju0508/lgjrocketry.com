import { getImageSources } from "../../lib/imageSources";

export default function ProjectPicture({ project, hero = false }) {
  const image = getImageSources(project.images[hero ? 0 : project.cardImage], 1600);
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={
        hero
          ? "(max-width: 760px) 100vw, 55vw"
          : "(max-width: 580px) 90vw, (max-width: 960px) 45vw, 29vw"
      }
      width={image.width}
      height={image.height}
      fetchPriority={hero ? "high" : "auto"}
      loading={hero ? "eager" : "lazy"}
      alt={hero ? project.title : ""}
    />
  );
}
