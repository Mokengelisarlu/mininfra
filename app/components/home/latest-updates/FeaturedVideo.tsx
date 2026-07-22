"use client";

interface Props {
  youtubeUrl: string;
  title: string;
}

export default function FeaturedVideo({ youtubeUrl, title }: Props) {
  return (
    <article className="relative h-full w-full overflow-hidden rounded-xl shadow-md">
      <div className="relative h-full w-full">
        <iframe
          src={youtubeUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    </article>
  );
}
