import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Mail, MapPin, Clock } from "lucide-react";
import { Share2, Bookmark } from "lucide-react";
import type { Job } from "./types";
import JobRow from "./JobRow";

type JobDetails = Job & {
  description: string;
  responsibilities?: string[];
  requirements?: string[];
  benefitsList?: string[];
};

export default function JobDetailsModal({
  open,
  onOpenChange,
  job,
  otherJobs = [],
  onApply
}:{
  open: boolean;
  onOpenChange: (v:boolean)=>void;
  job: JobDetails | null;
  otherJobs?: Job[];
  onApply?: (id:string)=>void;
}) {
  if (!job) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl p-0 overflow-hidden">
        {/* Header bar with title + actions + close */}
        <div className="flex items-center justify-between px-6 py-4 border-b bg-white">
          <DialogHeader className="p-0">
            <DialogTitle className="text-xl font-semibold">{job.title}</DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              {job.city} • {job.type} {job.benefits?.length ? <>• {job.benefits.join(" • ")}</> : null}
            </DialogDescription>
          </DialogHeader>

          <div className="flex gap-2">
            <Button onClick={()=>onApply?.(job.id)}>Apply Now</Button>
            <Button variant="outline"><Share2 className="h-4 w-4 mr-2" /> Share</Button>
            <Button variant="outline"><Bookmark className="h-4 w-4 mr-2" /> Save</Button>
            {/* <DialogClose asChild>
              <Button variant="ghost" className="ml-2">Close</Button>
            </DialogClose> */}
          </div>
        </div>

        {/* Body: 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
          {/* Left rail – Additional info + Other jobs */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Additional information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium">Job Type</p>
                    <p className="text-muted-foreground">{job.type}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-muted-foreground">{job.city}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-muted-foreground">thewinebistro@business.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Other Jobs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {otherJobs.slice(0,2).map(oj => (
                  <div key={oj.id} className="space-y-3">
                    <div className="text-sm">
                      <p className="font-medium">{oj.title}</p>
                      <p className="text-muted-foreground">
                        {oj.city} • {oj.type}{oj.benefits?.length ? <> • {oj.benefits.join(" • ")}</> : null}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={()=>onApply?.(oj.id)}>Apply Now</Button>
                      <Button size="sm" variant="outline"><Share2 className="h-4 w-4 mr-2" /> Share</Button>
                      <Button size="sm" variant="outline"><Bookmark className="h-4 w-4 mr-2" /> Save</Button>
                    </div>
                    <Separator />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right content – Description / sections */}
          <div className="lg:col-span-2 space-y-6">
            <section>
              <h3 className="text-lg font-semibold mb-2">Job description</h3>
              <p className="text-sm leading-6 text-muted-foreground">{job.description}</p>
            </section>

            {job.responsibilities?.length ? (
              <section>
                <h3 className="text-lg font-semibold mb-2">Key Responsibilities</h3>
                <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
                  {job.responsibilities.map((r,i)=><li key={i}>{r}</li>)}
                </ul>
              </section>
            ) : null}

            {job.requirements?.length ? (
              <section>
                <h3 className="text-lg font-semibold mb-2">Requirements</h3>
                <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
                  {job.requirements.map((r,i)=><li key={i}>{r}</li>)}
                </ul>
              </section>
            ) : null}

            {job.benefitsList?.length ? (
              <section>
                <h3 className="text-lg font-semibold mb-2">Benefits</h3>
                <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
                  {job.benefitsList.map((b,i)=><li key={i}>{b}</li>)}
                </ul>
              </section>
            ) : null}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
