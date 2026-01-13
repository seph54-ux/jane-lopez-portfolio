import { professionalSummary, personalInfo } from "@/lib/resume-data";
import { AnimatedSection } from "./animated-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { List, User, Cake, Ruler, Weight, HeartHandshake, Church, Flag } from "lucide-react";

const personalDetails = [
  { icon: Cake, label: "Date of Birth", value: personalInfo.dob },
  { icon: User, label: "Age", value: personalInfo.age },
  { icon: HeartHandshake, label: "Civil Status", value: personalInfo.civilStatus },
  { icon: Ruler, label: "Height", value: personalInfo.height },
  { icon: Weight, label: "Weight", value: personalInfo.weight },
  { icon: Church, label: "Religion", value: personalInfo.religion },
  { icon: Flag, label: "Nationality", value: personalInfo.nationality },
];


export function AboutSection() {
  return (
    <AnimatedSection id="about" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-accent">
              About Me
            </h2>
            <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {professionalSummary}
            </p>
          </div>
          <div className="flex items-center justify-center">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                  <List /> Personal Details
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                {personalDetails.map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <item.icon className="h-6 w-6 text-primary" />
                    <div>
                      <p className="font-semibold">{item.label}</p>
                      <p className="text-muted-foreground">{item.value}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
