import { useState } from "react";
import JobRow from "./JobRow";
import JobDetailsModal from "./JobDetailsModal";
import type { Job } from "./types";

type JobDetailsData = Job & {
  description: string;
  responsibilities?: string[];
  requirements?: string[];
  benefitsList?: string[];
};

export default function BusinessJobsTab({
  businessId,
  jobs
}:{ businessId: string; jobs: Job[] }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<JobDetailsData | null>(null);

  const openJob = (job: Job) => {
    // mock detail content for now
    const details: JobDetailsData = {
      ...job,
      description:
        "We are seeking a skilled and creative professional to join our team. You will collaborate with cross-functional teams and deliver excellent guest experiences.",
      responsibilities: [
        "Deliver great customer experience on the floor",
        "Maintain product knowledge and presentation standards",
        "Coordinate with kitchen/FOH for smooth service",
      ],
      requirements: [
        "Strong communication skills",
        "Availability on weekends",
        "Prior hospitality experience is a plus",
      ],
      benefitsList: [
        "Health insurance",
        "Employee meals",
        "Friendly team environment",
      ],
    };
    setSelected(details);
    setOpen(true);
  };

  return (
    <div className="space-y-5">
      {jobs.map(j => (
        <div key={j.id} onClick={()=>openJob(j)} className="cursor-pointer">
          <JobRow {...j} />
        </div>
      ))}

      <JobDetailsModal
        open={open}
        onOpenChange={setOpen}
        job={selected}
        otherJobs={jobs.filter(j => j.id !== selected?.id)}
        onApply={(id)=>console.log("apply", id)}
      />
    </div>
  );
}
