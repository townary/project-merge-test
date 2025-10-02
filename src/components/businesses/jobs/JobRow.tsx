import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bookmark, Share2 } from "lucide-react";
import { useState } from "react";

import type { Job } from "./types";


type JobRowProps = Job & {
  onApply?: (id: string) => void;
  onShare?: (id: string) => void;
};




export default function JobRow({
  id, title, city, type, benefits = ["Health insurance"], onApply, onShare
}: JobRowProps) {
  const [saved, setSaved] = useState(false);

  return (
    <Card className="rounded-2xl shadow-sm border border-gray-200/70">
      <div className="p-5 flex items-center justify-between gap-4">
        {/* Left: title + meta */}
        <div className="min-w-0">
          <h3 className="font-semibold text-[17px] leading-6 truncate">{title}</h3>
          <p className="text-sm text-muted-foreground mt-1 truncate">
            {city} <span className="mx-1">•</span> {type}
            {benefits.length ? (
              <>
                <span className="mx-1">•</span>
                {benefits.join(" • ")}
              </>
            ) : null}
          </p>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Button onClick={() => onApply?.(id)} className="px-4">
            Apply Now
          </Button>
          <Button variant="outline" onClick={() => onShare?.(id)} className="px-4">
            <Share2 className="h-4 w-4 mr-2" /> Share
          </Button>
          <Button
            variant="outline"
            onClick={() => setSaved(s => !s)}
            className={`px-4 ${saved ? "border-primary text-primary" : ""}`}
          >
            <Bookmark className="h-4 w-4 mr-2" />
            {saved ? "Saved" : "Save"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
