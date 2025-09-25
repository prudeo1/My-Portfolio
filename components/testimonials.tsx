"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

interface Testimonial {
  id: string
  username: string
  avatar: string
  content: string
  initials: string
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    username: "@JCJFYY",
    avatar: "/professional-headshot.png",
    content:
      "I love the feeling of being organized and having everything in one place. This app has been a game changer for me.",
    initials: "JC",
  },
  {
    id: "2",
    username: "@Audrey_G",
    avatar: "/young-woman-smiling.png",
    content: "This app is so easy to use and has helped me stay on top of my goals. I love how it keeps me motivated!",
    initials: "AG",
  },
  {
    id: "3",
    username: "@Lila",
    avatar: "/diverse-student-portraits.png",
    content:
      "Finally, an app that gets it. The daily check-ins and progress tracking have completely changed how I approach my studies.",
    initials: "L",
  },
  {
    id: "4",
    username: "@Princess",
    avatar: "/confident-woman.jpg",
    content: "Love it! So easy to use and it keeps me on track with all my goals. The community aspect is amazing too.",
    initials: "P",
  },
  {
    id: "5",
    username: "@Peytonia",
    avatar: "/diverse-college-students.png",
    content:
      "Great app! It has helped me stay organized and motivated. The daily reminders are perfect for keeping me focused.",
    initials: "PT",
  },
  {
    id: "6",
    username: "@Cory",
    avatar: "/young-man-casual.jpg",
    content:
      "I never thought I could stick to a routine, but this app made it so simple. The progress tracking is incredibly motivating.",
    initials: "C",
  },
]

export default function TestimonialMarquee() {
  const firstRowTestimonials = testimonials.slice(0, 3)
  const secondRowTestimonials = testimonials.slice(3, 6)

  // Duplicate for seamless loops
  const duplicatedFirstRow = [...firstRowTestimonials, ...firstRowTestimonials]
  const duplicatedSecondRow = [...secondRowTestimonials, ...secondRowTestimonials]

  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">
          Real Results from <span className="text-purple-400">Real People</span>
        </h2>
        <p className="text-slate-400 text-lg">Real Results from Real People.</p>
      </div>

      <div className="space-y-6">
        {/* First row - scrolling left to right */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-900 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-900 to-transparent z-10" />

          <div className="flex animate-marquee hover:pause-marquee">
            {duplicatedFirstRow.map((testimonial, index) => (
              <Card
                key={`first-${testimonial.id}-${index}`}
                className="flex-shrink-0 w-80 mx-3 bg-slate-800/40 border-slate-700/30 backdrop-blur-sm rounded-xl"
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.username} />
                      <AvatarFallback className="bg-purple-700 text-white text-sm">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-purple-300 font-medium text-sm">{testimonial.username}</p>
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{testimonial.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Second row - scrolling right to left */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-900 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-900 to-transparent z-10" />

          <div className="flex animate-marquee-reverse hover:pause-marquee">
            {duplicatedSecondRow.map((testimonial, index) => (
              <Card
                key={`second-${testimonial.id}-${index}`}
                className="flex-shrink-0 w-80 mx-3 bg-slate-800/40 border-slate-700/30 backdrop-blur-sm rounded-xl"
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.username} />
                      <AvatarFallback className="bg-purple-700 text-white text-sm">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-purple-300 font-medium text-sm">{testimonial.username}</p>
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{testimonial.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
