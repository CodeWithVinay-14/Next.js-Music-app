'use client'
import Link from "next/link"
import { HoverEffect } from "./ui/card-hover-effect";

function UpcomingWebinars() {

    const featuredWebinars = [
  {
    title: "Understanding Music Theory",
    description:
      "Dive deep into the fundamentals of music theory and enhance your musical skills.",
    slug: "understanding-music-theory",
    isFeatured: true,
  },
  {
    title: "Mastering Rhythm & Timing",
    description:
      "Learn how to internalize rhythm, improve timing, and play with better musical accuracy.",
    slug: "mastering-rhythm-timing",
    isFeatured: true,
  },
  {
    title: "Introduction to Songwriting",
    description:
      "Discover how to craft meaningful lyrics, melodies, and chord progressions for original songs.",
    slug: "introduction-to-songwriting",
    isFeatured: true,
  },
  {
    title: "Basics of Music Production",
    description:
      "Understand the essentials of producing music using modern digital audio workstations.",
    slug: "basics-of-music-production",
    isFeatured: true,
  },
  {
    title: "Vocal Training for Beginners",
    description:
      "Learn breathing techniques, vocal warmups, and exercises to improve your singing voice.",
    slug: "vocal-training-for-beginners",
    isFeatured: true,
  },
  {
    title: "Guitar Techniques & Chord Theory",
    description:
      "Enhance your guitar skills by understanding chord shapes, strumming patterns, and techniques.",
    slug: "guitar-techniques-chord-theory",
    isFeatured: true,
  }
];

  return (
    <div className="p-12 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center">
                <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">
                    FEATURED WEBINARS
                    </h2>
                <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
                    Enhance Your Musical Journey
                    </p>
            </div>
            <div className="mt-10">
                <HoverEffect items={featuredWebinars.map(webinar => (
                    {
                        title: webinar.title,
                        description: webinar.description,
                        link: `/${webinar.slug}`
                    }
                ))} />
            </div>
            <div className="mt-10 text-center">
                <Link href={"/"} 
                className="px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200">
                View All Webinars
                </Link>
            </div>
        </div>
        
    </div>
  )
}

export default UpcomingWebinars