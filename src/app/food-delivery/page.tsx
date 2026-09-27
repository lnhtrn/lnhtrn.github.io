import Link from "next/link"
import { ProfileSection } from "@/components/profile-section"
import { aboutMe } from "@/data/aboutme"

export default function FoodDeliveryPage() {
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
                Making Service Robots Playful and Fun for Blind and Low Vision People
              </h1>

              <p className="font-serif text-sm text-zinc-700 leading-relaxed">
                Robots tend to be designed in order to be appealing to the person interacting with them, often presenting as ‘cute’ in appearance. While accessibility concerns are a major factor when designing robots for interaction with Blind and Low Vision (BLV) audiences, these more ‘aesthetic’ factors deserve to be considered for non-sighted users. We interviewed low-vision individuals in order to identify both accessibility concerns and cuteness preferences in order to conceptualize a potential framework for design that maintains a priority in encouraging positive interactions along with addressing a potential accessibility issue in modern robot design. We focus on robots that are made for the general public rather than service robots specifically tailored to BLV individuals. We present a design framework centering on both cuteness and accessibility, then employ the framework in a case study to design an accessible food-delivery robot and evaluate a Wizard-of-Oz implementation of our design to find that ultimately, a cuter, warmer design was preferred. 
              </p>
            </section>

            {/* Video */}
            <section className="space-y-4">
              <div className="aspect-video w-full">
                <iframe
                  className="w-full h-full rounded-sm"
                  src="https://www.youtube.com/embed/kbLp9KzEDQg" 
                  title="Project presentation"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </section>

            {/* Description */}
            <section className="space-y-6">
              <p className="font-serif text-sm text-zinc-700 leading-relaxed">
                BLV (Blind and Low Vision) individuals often face challenges when interacting with robots, particularly in terms of accessibility and user experience. This project explores how to design robots that are not only accessible but also appealing to BLV users, emphasizing the importance of cuteness and warmth in robot design.
              </p>

              <p className="font-serif text-sm text-zinc-700 leading-relaxed">
                To explore this, we designed two prototypes of food-delivery robots, each incorporating different levels of cuteness, but with similar functional capabilities, and use them to conduct a pilot study with 10 blindfolded participants. To evaluate the effectiveness of our design and compare the two conditions, we administered a modified version of the Godspeed Questionnaire Series and a short semi-structured interview after each condition was completed.
              </p>

              <p className="font-serif text-sm text-zinc-700 leading-relaxed">
                From this pilot study, we found that users largely prefer sound as the mode of interaction, with haptics being a close runner-up. The details of our findings are further elaborated in the video shown above and the full report attached below. 
              </p>

             {/* Full report attachment embedded here */}
             <div className="mt-6">
               <iframe
                 className="w-full h-full rounded-sm"
                 src="../src/images/Final_Report_Group1.pdf" 
                 title="Full report"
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
