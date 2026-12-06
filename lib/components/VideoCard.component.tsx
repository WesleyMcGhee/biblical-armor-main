import Image from "next/image";
import { Play } from "lucide-react";
import type { YouTubeVideo } from "@/lib/youtube";

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}

export function VideoCard({ video }: { video: YouTubeVideo }) {
  const date = formatDate(video.publishedAt);
  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-background border border-border rounded-lg overflow-hidden hover:border-accent transition-colors group"
    >
      <div className="relative aspect-video bg-muted flex items-center justify-center">
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
        <div className="relative w-16 h-16 bg-primary/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
          <Play className="h-6 w-6 text-primary-foreground ml-1" />
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{video.title}</h3>
        {video.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{video.description}</p>
        )}
        {date && <p className="text-xs text-muted-foreground">{date}</p>}
      </div>
    </a>
  );
}
