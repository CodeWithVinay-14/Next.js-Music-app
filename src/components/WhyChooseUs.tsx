'use client'

import { StickyScroll } from "./ui/sticky-scroll-reveal";

const musicSchoolContent = [
  {
    title: "Discover Your Sound with Us: A Personal Journey in Music Mastery",
    description:
      "Embark on a musical journey that's uniquely yours. Our personalized instruction adapts to your individual needs, setting the stage for unparalleled growth and creativity. At our music school, your aspirations meet our dedicated support, creating a harmonious path to mastery.",
  },
  {
    title: "Unlock Your Musical Potential with Expert Guidance",
    description:
      "Step into an environment where passion meets precision. Our experienced instructors help you build strong musical foundations while encouraging artistic expression. Whether you're a beginner or advancing your craft, we guide you toward becoming the musician you envision.",
  },
  {
    title: "Where Creativity Flourishes and Skills Come Alive",
    description:
      "Experience a curriculum designed to nurture both your creativity and technical skills. From hands-on practice to innovative learning methods, we ensure that every lesson sparks inspiration and fuels steady growth in your musical abilities.",
  },
  {
    title: "Transform Your Talent into Art Through Structured Learning",
    description:
      "Our school blends discipline with imagination, helping students convert raw talent into refined art. Through thoughtfully crafted lessons and engaging activities, we help you build confidence, stage presence, and musical excellence.",
  },
  {
    title: "Join a Community That Celebrates Music and Growth",
    description:
      "Become part of a vibrant community where music thrives. Collaborate with fellow learners, participate in performances, and immerse yourself in an environment that supports your continuous evolution as a musician.",
  },
  {
    title: "Master Your Instrument with Purpose and Passion",
    description:
      "Whether it's piano, guitar, violin, or vocals, our focused training ensures you master your instrument step by step. With tailored lessons and dedicated mentorship, you’ll develop the precision, emotion, and confidence needed to shine.",
  },
];

function WhyChooseUs() {
  return (
    <div>
        <StickyScroll content={musicSchoolContent} />
    </div>
  )
}

export default WhyChooseUs