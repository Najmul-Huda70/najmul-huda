import { Calendar, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";

export default function BlogCard({ post }: { post: any }) {
  return (
    <Link href={`/blog/${post._id}`} className="group h-full block">
      <Card className="h-full overflow-hidden flex flex-col hover:border-text transition-all duration-300">
        {/* Cover image */}
        <div className="relative w-full aspect-video shrink-0 overflow-hidden bg-surface2 border-b border-border">
          {post.coverImage ? (
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-center">
              <span className="font-serif italic text-lg text-muted opacity-50 line-clamp-3">
                {post.title}
              </span>
            </div>
          )}
          {/* Category badge */}
          <div className="absolute top-3 right-3 z-10">
            <Badge variant="mono" className="uppercase font-semibold text-[10px]">
              {post.category}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <CardHeader className="p-5 pb-2 flex flex-col">
          {/* Date + read time */}
          <div className="flex items-center gap-3 text-[11px] font-mono text-muted mb-2">
            <span className="flex items-center gap-1">
              <Calendar size={11} />
              {new Date(post.publishedAt || Date.now()).toLocaleDateString(
                "en-US",
                { month: "short", day: "numeric", year: "numeric" }
              )}
            </span>
            {post.readTime && (
              <span className="flex items-center gap-1">
                <Clock size={11} />
                {post.readTime}
              </span>
            )}
          </div>

          <CardTitle className="text-base font-medium line-clamp-2 text-text group-hover:opacity-80 transition-opacity">
            {post.title}
          </CardTitle>
        </CardHeader>

        <div className="px-5 py-1 flex-1">
          <CardDescription className="text-xs sm:text-[13px] line-clamp-3 leading-relaxed font-sans">
            {post.excerpt}
          </CardDescription>
        </div>

        {/* Tags */}
        <CardFooter className="p-5 pt-3 mt-auto min-h-[44px] flex flex-wrap gap-1.5">
          {post.tags &&
            post.tags.slice(0, 5).map((tag: string) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          {post.tags && post.tags.length > 5 && (
            <span className="text-[10px] font-mono text-muted px-1.5 py-0.5">
              +{post.tags.length - 5}
            </span>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
}
