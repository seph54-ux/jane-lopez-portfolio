import { workExperience } from "@/lib/resume-data";
import { AnimatedSection } from "./animated-section";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

export function ExperienceSection() {
  return (
    <AnimatedSection id="experience">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-accent">
            Work Experience
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            A timeline of my professional journey and contributions.
          </p>
        </div>

        <div className="relative mt-12 pl-6 before:absolute before:left-6 before:top-0 before:h-full before:w-0.5 before:bg-border md:pl-0 md:before:left-1/2 md:before:-translate-x-1/2">
          {workExperience.map((job, index) => (
            <div
              key={job.title + job.company}
              className={`relative mb-12 md:flex ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div
                className={`absolute -left-9 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground md:left-1/2 md:-translate-x-1/2 md:-translate-y-4`}
              >
                <Briefcase className="h-4 w-4" />
              </div>
              <div
                className={`w-full md:w-1/2 ${
                  index % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"
                }`}
              >
                <Card className="transition-shadow duration-300 hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="font-headline text-xl">{job.title}</CardTitle>
                    <CardDescription className="flex flex-col">
                      <span className="font-semibold text-foreground">{job.company}</span>
                      <span>{job.duration}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className={`list-disc space-y-2 pl-5 ${index % 2 !== 0 ? 'md:text-left' : 'md:text-left'}`}>
                      {job.responsibilities.map((resp, i) => (
                        <li key={i} className="text-muted-foreground">{resp}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
