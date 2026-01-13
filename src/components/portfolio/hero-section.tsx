import Image from "next/image";
import { Button } from "@/components/ui/button";
import { contactDetails } from "@/lib/resume-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { MapPin, Mail, Phone, Bot } from "lucide-react";
import { AnimatedSection } from "./animated-section";
import { ResumeGeneratorDialog } from "./resume-generator-dialog";

export function HeroSection() {
  const profileImage = PlaceHolderImages.find(
    (img) => img.id === "jane-lopez-profile"
  );

  return (
    <AnimatedSection id="home" className="w-full">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="relative mx-auto w-fit">
            <div className="absolute inset-0.5 -m-0.5 rounded-full bg-gradient-to-tr from-accent to-primary opacity-50 blur-xl"></div>
            {profileImage && (
              <Image
                src={profileImage.imageUrl}
                alt={profileImage.description}
                data-ai-hint={profileImage.imageHint}
                width={300}
                height={300}
                className="relative h-[250px] w-[250px] rounded-full object-cover shadow-lg md:h-[300px] md:w-[300px]"
                priority
              />
            )}
          </div>
          <div className="space-y-4 text-center lg:text-left">
            <div className="space-y-2">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-accent">
                {contactDetails.name}
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Dedicated Business Professional
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
                <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-sm">{contactDetails.address}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-primary" />
                    <a href={`mailto:${contactDetails.email}`} className="text-sm hover:underline">{contactDetails.email}</a>
                </div>
                <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-primary" />
                    <a href={`tel:${contactDetails.phone}`} className="text-sm hover:underline">{contactDetails.phone}</a>
                </div>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center lg:justify-start">
              <Button asChild variant="default" size="lg">
                <a href="#contact">Contact Me</a>
              </Button>
              <ResumeGeneratorDialog>
                <Button variant="outline" size="lg">
                  <Bot className="mr-2 h-5 w-5" />
                  AI Resume Builder
                </Button>
              </ResumeGeneratorDialog>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
