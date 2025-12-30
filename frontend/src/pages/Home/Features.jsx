import React from "react";
import { Zap, Users, Palette, Lock, Cloud, Sparkles } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Experience real-time collaboration with zero lag. Your changes appear instantly for everyone.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Work together seamlessly with unlimited team members. See cursors, edits, and comments in real-time.",
  },
  {
    icon: Palette,
    title: "Infinite Canvas",
    description:
      "Never run out of space. Draw, sketch, and brainstorm on an endless canvas that grows with your ideas.",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description:
      "Bank-level encryption keeps your work safe. Control access with advanced permissions and SSO.",
  },
  {
    icon: Cloud,
    title: "Auto-Sync",
    description:
      "Everything saves automatically to the cloud. Access your boards from anywhere, on any device.",
  },
  {
    icon: Sparkles,
    title: "Smart Templates",
    description:
      "Kickstart your projects with pre-built templates for brainstorming, design, and planning.",
  },
];

const Features = () => {
  return (
    <section className="bg-white px-6 py-20 sm:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl sm:text-5xl font-bold text-gray-900">
            Everything you need to
            <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {" "}
              collaborate better
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Powerful features designed to make teamwork effortless and
            creativity boundless.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:border-indigo-200 hover:shadow-lg"
              >
                <div className="mb-4 inline-flex rounded-xl bg-indigo-100 p-3 text-indigo-600 transition-all group-hover:bg-indigo-600 group-hover:text-white">
                  <IconComponent className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
