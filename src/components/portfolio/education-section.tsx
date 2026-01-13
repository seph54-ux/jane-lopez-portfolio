import { education, seminars } from "@/lib/resume-data";
import { AnimatedSection } from "./animated-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, BookOpenCheck } from "lucide-react";

export function EducationSection() {
  return (
    <AnimatedSection id="education">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-accent">
            Education & Training
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            My academic background and professional development.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-12">
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <GraduationCap className="h-10 w-10 text-primary" />
              <div>
                <CardTitle className="font-headline text-xl">{education.degree}</CardTitle>
                <p className="text-sm text-muted-foreground">{education.major}</p>
              </div>
            </CardHeader>
            <CardContent>
              <p className="font-semibold">{education.university}</p>
              <p className="text-sm text-muted-foreground">{education.years}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <BookOpenCheck className="h-10 w-10 text-primary" />
              <CardTitle className="font-headline text-xl">Seminars & Training</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5">
                {seminars.map((seminar, index) => (
                  <li key={index} className="text-muted-foreground">
                    <span className="font-semibold text-foreground">{seminar.title}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </AnimatedSection>
  );
}
