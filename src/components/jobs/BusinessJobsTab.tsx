import { Separator } from "@/components/ui/separator";
import JobRow from "./JobRow";

import type { Job } from "./types";

type BusinessJobsTabProps = {
  businessId: string;
  jobs: Job[];
};



export default function BusinessJobsTab({ businessId, jobs }: BusinessJobsTabProps) {
  return (
    <div className="space-y-4">
      {/* small header to mirror figma spacing under the Business tabs */}
      <div className="pt-2">
        <Separator className="opacity-0" />
      </div>

      {jobs.length === 0 ? (
        <div className="text-sm text-muted-foreground border rounded-xl p-8 text-center">
          This business hasn’t posted any jobs yet.
        </div>
      ) : (
        <div className="space-y-5">
          {jobs.map(j => (
            <JobRow key={j.id} {...j} onApply={(id)=>console.log("apply", id)} onShare={(id)=>console.log("share", id)} />
          ))}
        </div>
      )}
    </div>
  );
}
