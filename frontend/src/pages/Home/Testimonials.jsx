import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Star, TrendingUp, Users, Zap } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Designer at TechCorp",
    content:
      "Figma-Lite transformed how our team collaborates. The real-time features are game-changing!",
    avatar: "from-pink-400 to-rose-400",
  },
  {
    name: "Michael Rodriguez",
    role: "Engineering Lead at StartupXYZ",
    content:
      "We switched from other tools and never looked back. The infinite canvas is exactly what we needed.",
    avatar: "from-blue-400 to-cyan-400",
  },
  {
    name: "Emily Thompson",
    role: "Creative Director at Agency",
    content:
      "Simple enough for our clients, powerful enough for our designers. Perfect balance.",
    avatar: "from-purple-400 to-indigo-400",
  },
];

const stats = [
  {
    icon: Users,
    value: "50,000+",
    label: "Active Teams",
  },
  {
    icon: Zap,
    value: "1M+",
    label: "Boards Created",
  },
  {
    icon: TrendingUp,
    value: "99.9%",
    label: "Uptime",
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "User Rating",
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="bg-white px-6 py-20 sm:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Stats */}
        <div className="mb-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="mb-3 inline-flex rounded-full bg-indigo-100 p-3 text-indigo-600">
                  <IconComponent className="h-6 w-6" />
                </div>
                <div className="mb-1 bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4">Loved by Teams Worldwide</h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            See what our users have to say about their experience with
            Figma-Lite.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
              className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:shadow-lg"
            >
              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="mb-6 text-gray-700">{testimonial.content}</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`h-12 w-12 rounded-full bg-linear-to-br ${testimonial.avatar}`}
                ></div>
                <div>
                  <div>{testimonial.name}</div>
                  <div className="text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
