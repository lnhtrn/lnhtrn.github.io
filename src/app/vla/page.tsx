import Link from "next/link"
import { ProfileSection } from "@/components/profile-section"
import { aboutMe } from "@/data/aboutme"

export default function VLAPage() {
  return (
    <div className="min-h-screen bg-[#FFFCF8]">
      <div className="max-w-screen-lg mx-auto px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
          
          {/* Left column */}
          <div className="col-span-12 md:col-span-4 space-y-12 mb-8 md:mb-0">
            <div className="md:sticky top-12 space-y-8">
              <ProfileSection aboutMe={aboutMe} />

              <Link
                href="/"
                className="text-sm font-serif underline text-zinc-700 hover:text-zinc-900"
              >
                ← Back to home
              </Link>
            </div>
          </div>

          {/* Right column */}
          <div className="col-span-12 md:col-span-7 md:col-start-6 space-y-16">
            
            <section className="space-y-4">
              <h1 className="font-serif text-2xl tracking-wide">
                Investigation of Racial Bias in Vision-Language Assistants (VLAs) in Workplace Settings
              </h1>

              <p className="font-serif text-sm text-zinc-700 leading-relaxed">
                This project investigates the presence of racial bias in Vision-Language Assistants (VLAs) used in hiring systems. Through a series of experiments and analyses, we demonstrate that VLAs can carry stereotypes and biases that may negatively impact candidates&apos; chances of being hired. The findings highlight the importance of addressing bias in AI systems to ensure fair and equitable outcomes in workplace settings. 
              </p>
            </section>

            {/* Poster */}
            <section className="space-y-4">
              {/* Full report attachment embedded here */}
              <div className="mt-6">
                <iframe
                  className="w-full h-full rounded-sm"
                  src="/data/VLAPosterPresentation.pdf" 
                  title="Poster Presented"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  )
}
