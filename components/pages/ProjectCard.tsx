"use client";

import { useState } from "react";
import Link from "next/link";
import type { Work, WorkStatus } from "@/models/types";
import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

const STATUS_LABEL: Record<WorkStatus, string> = {
  live: "● LIVE",
  progress: "IN PROGRESS",
  archived: "ARCHIVED",
};

export default function ProjectCard({
  work,
  index,
}: {
  work: Work;
  index: number;
}) {
  const [imgError, setImgError] = useState(false);
  const visibleTags = work.tags?.slice(0, 5) ?? [];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="h-full"
    >
      <Link href={`/projects/${work._id}`} className="block h-full group">
        <Card className="h-full flex flex-col overflow-hidden group-hover:border-text transition-colors">
          {/* Image banner */}
          <div className="relative h-[200px] shrink-0 bg-surface2 overflow-hidden border-b border-border">
            <div className="absolute top-3 left-3 z-10">
              <Badge variant={work.status === "live" ? "live" : "secondary"}>
                {STATUS_LABEL[work.status]}
              </Badge>
            </div>
            <span className="absolute top-3 right-3.5 font-mono text-xs text-muted z-10">
              {String(index + 1).padStart(2, "0")}
            </span>

            {work.image?.[0] && !imgError ? (
              <Image
                src={work.image[0]}
                alt={work.title}
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-3xl text-muted opacity-40">◆</span>
              </div>
            )}
          </div>

          {/* Header & Meta */}
          <CardHeader className="p-5 pb-2">
            <CardTitle className="text-base font-medium line-clamp-2 text-text group-hover:opacity-80 transition-opacity">
              {work.title}
            </CardTitle>
            <div className="text-xs text-muted font-mono capitalize pt-0.5">
              {work.type} · {work.year}
            </div>
          </CardHeader>

          {/* Description & Metric */}
          <CardContent className="p-5 pt-1 pb-4 flex flex-col flex-1">
            <CardDescription className="text-xs sm:text-[13px] line-clamp-3 leading-relaxed font-sans mb-4 flex-1">
              {work.short_description}
            </CardDescription>

            {work.metricValue && (
              <div className="flex items-baseline gap-2 mt-auto pt-2">
                <span className="font-mono text-base text-text font-semibold">
                  {work.metricValue}
                </span>
                <span className="text-xs text-muted">{work.metricLabel}</span>
              </div>
            )}
          </CardContent>

          {/* Tags */}
          <CardFooter className="p-5 pt-0 mt-auto min-h-[44px] flex gap-1.5 flex-wrap">
            {visibleTags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
            {(work.tags?.length ?? 0) > 5 && (
              <span className="text-[10px] font-mono text-muted px-1.5 py-0.5">
                +{(work.tags?.length ?? 0) - 5}
              </span>
            )}
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
}
