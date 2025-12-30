import React from "react";
import { UserPlus, PenTool, Share2, Rocket } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Sign Up",
    description:
      "Create your free account in seconds. No credit card required.",
  },
  {
    icon: PenTool,
    title: "Create Board",
    description:
      "Start from scratch or choose a template that fits your needs.",
  },
  {
    icon: Share2,
    title: "Invite Team",
    description:
      "Share a link with your team and start collaborating instantly.",
  },
  {
    icon: Rocket,
    title: "Build Together",
    description: "Brainstorm, design, and bring your ideas to life as a team.",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-linear-to-br from-indigo-50 to-purple-50 px-6 py-20 sm:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl sm:text-5xl font-bold text-gray-900">
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Get started in minutes. It's so easy, you'll wonder how you worked
            without it.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Connection Lines - Hidden on mobile */}
          <div className="absolute left-0 top-16 hidden h-0.5 w-full bg-linear-to-r from-indigo-200 via-purple-200 to-indigo-200 lg:block"></div>

          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div
                key={step.title}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step Number */}
                <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg ring-4 ring-indigo-100">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-indigo-500 to-purple-600 text-white">
                    <IconComponent className="h-6 w-6" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>

                {/* Step Number Badge */}
                <div className="mt-4 flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-600">
                  {index + 1}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
