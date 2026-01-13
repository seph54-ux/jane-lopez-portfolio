"use client";

import { useState, type ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  interactiveResumeGeneration,
  type InteractiveResumeGenerationInput,
} from "@/ai/flows/interactive-resume-generation";
import {
  contactDetails,
  professionalSummary,
  personalInfo,
  workExperience,
  education,
  seminars,
  characterReference,
} from "@/lib/resume-data";
import { Copy, Sparkles, Download } from "lucide-react";
import { Card, CardContent } from "../ui/card";

function formatResumeData(): Omit<
  InteractiveResumeGenerationInput,
  "jobDescription"
> {
  const resumeText = `
WORK EXPERIENCE
${workExperience
  .map(
    (job) => `
${job.title} at ${job.company} (${job.duration})
- ${job.responsibilities.join("\n- ")}
`
  )
  .join("\n")}
EDUCATION
${education.degree}, ${education.major} - ${education.university} (${
    education.years
  })

SEMINARS & TRAINING
${seminars.map((s) => `- ${s.title}`).join("\n")}
  `.trim();

  const personalInfoText = `
Name: ${contactDetails.name}
Summary: ${professionalSummary}
Date of Birth: ${personalInfo.dob}
Civil Status: ${personalInfo.civilStatus}
Nationality: ${personalInfo.nationality}
Reference: ${characterReference.name}
  `.trim();

  return {
    resumeData: resumeText,
    personalInformation: personalInfoText,
  };
}

export function ResumeGeneratorDialog({ children }: { children: ReactNode }) {
  const [jobDescription, setJobDescription] = useState("");
  const [generatedResume, setGeneratedResume] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!jobDescription.trim()) {
      toast({
        title: "Error",
        description: "Please provide a job description.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setGeneratedResume("");

    try {
      const resumeBase = formatResumeData();
      const result = await interactiveResumeGeneration({
        ...resumeBase,
        jobDescription,
      });
      setGeneratedResume(result.targetedResume);
      toast({
        title: "Resume Generated!",
        description: "Your tailored resume is ready.",
      });
    } catch (error) {
      console.error("Error generating resume:", error);
      toast({
        title: "Generation Failed",
        description:
          "There was an error generating your resume. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedResume);
    toast({ title: "Copied to clipboard!" });
  };
  
  const handleDownload = () => {
    const blob = new Blob([generatedResume], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Targeted-Resume-Jane-Lopez.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast({ title: "Resume downloaded!" });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[800px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl flex items-center gap-2">
            <Sparkles className="text-accent" /> AI-Powered Resume Generator
          </DialogTitle>
          <DialogDescription>
            Paste a job description below to generate a resume tailored
            specifically for that role.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="job-description">Job Description</Label>
            <Textarea
              id="job-description"
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="min-h-[150px]"
            />
          </div>
          <Button onClick={handleGenerate} disabled={isLoading}>
            {isLoading ? "Generating..." : "Generate Resume"}
          </Button>
        </div>
        {generatedResume && (
          <div>
            <h3 className="mb-2 font-semibold">Generated Resume:</h3>
             <Card className="max-h-[300px] overflow-y-auto">
                <CardContent className="p-4">
                   <pre className="whitespace-pre-wrap text-sm font-sans">{generatedResume}</pre>
                </CardContent>
             </Card>
            <DialogFooter className="mt-4 gap-2 sm:justify-end">
              <Button variant="outline" onClick={handleCopy}>
                <Copy className="mr-2 h-4 w-4" /> Copy
              </Button>
              <Button variant="default" onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" /> Download
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
