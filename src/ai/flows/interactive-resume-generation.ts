'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating targeted resumes based on user data and job descriptions.
 *
 * The flow takes in user data (resume, personal info, etc.) and a job description, then uses an LLM to tailor the resume to the specific job.
 * It exports:
 *   - interactiveResumeGeneration: The main function to call to generate a targeted resume.
 *   - InteractiveResumeGenerationInput: The input type for the interactiveResumeGeneration function.
 *   - InteractiveResumeGenerationOutput: The output type for the interactiveResumeGeneration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InteractiveResumeGenerationInputSchema = z.object({
  resumeData: z.string().describe('The user\'s existing resume data in text format.'),
  jobDescription: z.string().describe('The job description for the targeted role.'),
  personalInformation: z.string().describe('Additional personal information about the user.'),
});
export type InteractiveResumeGenerationInput = z.infer<typeof InteractiveResumeGenerationInputSchema>;

const InteractiveResumeGenerationOutputSchema = z.object({
  targetedResume: z.string().describe('The generated resume tailored to the job description.'),
});
export type InteractiveResumeGenerationOutput = z.infer<typeof InteractiveResumeGenerationOutputSchema>;

export async function interactiveResumeGeneration(input: InteractiveResumeGenerationInput): Promise<InteractiveResumeGenerationOutput> {
  return interactiveResumeGenerationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interactiveResumeGenerationPrompt',
  input: {schema: InteractiveResumeGenerationInputSchema},
  output: {schema: InteractiveResumeGenerationOutputSchema},
  prompt: `You are an expert resume writer. Your goal is to tailor a resume to a specific job description.

  Here is the user's resume data:
  {{resumeData}}

  Here is the job description:
  {{jobDescription}}

  Here is the user's personal information:
  {{personalInformation}}

  Based on this information, create a targeted resume that highlights the most relevant skills and experience for the job.  The targeted resume should be in plain text format.
  Make sure it is ATS (Applicant Tracking System) friendly.
  Do not include any contact information for the character reference.
  Make sure the format is the same as the user's original resume.

  Targeted Resume:`, 
});

const interactiveResumeGenerationFlow = ai.defineFlow(
  {
    name: 'interactiveResumeGenerationFlow',
    inputSchema: InteractiveResumeGenerationInputSchema,
    outputSchema: InteractiveResumeGenerationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {targetedResume: output!.targetedResume};
  }
);
