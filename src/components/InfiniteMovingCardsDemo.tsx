'use client'
 
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import { cn } from "@/utils/cn";

const musicTestimonials = [
  {
    quote:
      "This school helped me discover a confidence in my music I never knew I had. Every lesson felt like a breakthrough, and the instructors genuinely cared about my growth.",
    name: "Arjun Mehta",
    title: "Piano Student",
  },
  {
    quote:
      "Learning guitar here transformed my approach to music. The guidance, patience, and motivating environment pushed me to play with passion and precision.",
    name: "Sara Verma",
    title: "Guitar Program Graduate",
  },
  {
    quote:
      "The vocal training sessions were incredible. I improved my range, breathing control, and stage presence—all thanks to highly skilled vocal coaches.",
    name: "Neha Sharma",
    title: "Vocal Performance Student",
  },
  {
    quote:
      "What I loved most was how personalized the lessons were. My instructor understood my goals and helped me progress faster than I expected.",
    name: "Rohan Gupta",
    title: "Drums & Rhythm Student",
  },
  {
    quote:
      "From music theory to real performance opportunities, the experience has been amazing. I feel more prepared than ever to pursue music professionally.",
    name: "Kiara Fernandes",
    title: "Advanced Music Theory Student",
  },
];


function MusicInfiniteMovingCardsDemo() {
  return (
    <div className="relative flex h-[40rem] w-full items-center justify-center bg-white dark:bg-black">
      <div className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      >
        <div className="p-50">
          <h2 className="text-3xl font-bold text-center mb-8 z-10"
      >
        Hear our Harmony: Voices of Success
      </h2>
      <div className="flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col antialiased items-center justify-center relative overflow-hidden">
            <InfiniteMovingCards
            items={musicTestimonials}
            direction="right"
            speed="slow"
      />
        </div>
      </div>
        </div>
      </div>
    </div>
  )
}

export default MusicInfiniteMovingCardsDemo