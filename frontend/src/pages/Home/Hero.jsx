import React from "react";
import { ArrowRight, Play } from "lucide-react";
import { NavLink ,Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-indigo-50 via-white to-purple-50 px-6 py-20 sm:py-32">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-purple-200 opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-indigo-200 opacity-20 blur-3xl"></div>
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-sm text-indigo-700">
            <span className="h-2 w-2 rounded-full bg-indigo-500"></span>
            <span>Now with real-time collaboration</span>
          </div>

          {/* Headline */}
          <h1 className="mb-6 text-5xl sm:text-6xl font-bold text-gray-900">
            Your Ideas Come to Life
            <br />
            <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              On the Infinite Canvas
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-600">
            Figma-Lite is the collaborative whiteboard that brings teams
            together to brainstorm, design, and build amazing things. Simple,
            powerful, and delightfully easy to use.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to={"/dashboard"} className="group flex items-center gap-2 rounded-full bg-indigo-600 px-8 py-4 text-white font-semibold transition-all hover:bg-indigo-700 hover:shadow-lg">
              Get Started Free
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <button className="flex items-center gap-2 rounded-full border-2 border-gray-300 bg-white px-8 py-4 text-gray-700 font-semibold transition-all hover:border-gray-400 hover:shadow-md">
              <Play className="h-5 w-5" />
              Watch Demo
            </button>
          </div>

          {/* Social Proof */}
          <div className="mt-12 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="h-10 w-10 rounded-full border-2 border-white bg-linear-to-br from-indigo-400 to-purple-400"
                ></div>
              ))}
            </div>
            <p className="text-sm text-gray-600">
              Join{" "}
              <span className="font-semibold text-indigo-600">50,000+</span>{" "}
              teams already collaborating
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
