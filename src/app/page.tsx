"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Activity, 
  Brain, 
  Target, 
  Shield, 
  ChevronRight,
  CheckCircle,
  ArrowRight,
  Zap,
  Users,
  AlertTriangle
} from "lucide-react";
import { Button, Card, CardContent } from "@/components/ui";

/**
 * Landing Page - Premium marketing splash for PhysicAI Therapy
 * Mobile-first design with trust signals and clear CTAs
 */
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section with Athletic Image Background */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2940&auto=format&fit=crop"
            alt="Athlete in recovery"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/95 via-slate-950/80 to-emerald-950/70" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full px-6 py-20 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-2xl"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-6"
            >
              <Activity className="h-4 w-4" />
              AI-Powered Recovery
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
              AI-guided injury recovery and{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                return-to-sport
              </span>{" "}
              training
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-xl">
              Get personalized assessment and phased recovery plans designed for 
              athletes. Understand your injury, track your progress, return stronger.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/assessment">
                <Button size="xl" className="w-full sm:w-auto gap-2">
                  Start Recovery Assessment
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button variant="outline" size="xl" className="w-full sm:w-auto border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white">
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Trust Signal */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-10 flex items-center gap-3 text-sm text-slate-400"
            >
              <Shield className="h-5 w-5 text-emerald-500" />
              <span>Educational guidance only • Not a medical diagnosis</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-slate-700 flex items-start justify-center p-2"
          >
            <div className="w-1.5 h-2 rounded-full bg-emerald-500" />
          </motion.div>
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              How PhysicAI Works
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              Three simple steps to understand your injury and start your personalized recovery journey.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                step: "01",
                title: "Smart Assessment",
                description: "Answer guided questions about your injury. Our AI analyzes symptoms, movement tests, and sport context.",
                color: "from-blue-500 to-indigo-500",
              },
              {
                icon: Target,
                step: "02",
                title: "Understand Your Injury",
                description: "Get ranked possible conditions with confidence levels, explanations, and clear next steps.",
                color: "from-emerald-500 to-teal-500",
              },
              {
                icon: Zap,
                step: "03",
                title: "Recover & Return",
                description: "Follow your personalized phased recovery plan with workout-app UX. Track progress and return stronger.",
                color: "from-amber-500 to-orange-500",
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-slate-200/60">
                  <CardContent className="p-8">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6`}>
                      <item.icon className="h-7 w-7 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-slate-400">Step {item.step}</span>
                    <h3 className="text-xl font-bold text-slate-900 mt-2">{item.title}</h3>
                    <p className="mt-3 text-slate-500 leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                Built for athletes who want to come back{" "}
                <span className="text-emerald-600">stronger</span>
              </h2>
              <p className="mt-6 text-lg text-slate-500">
                Whether you&apos;re a weekend warrior or competitive athlete, 
                PhysicAI provides the guidance you need to understand your injury 
                and return to the sport you love.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  "Runners with knee or ankle issues",
                  "Lifters recovering from shoulder or back strain",
                  "Court sport athletes with sprains and tendinopathy",
                  "Anyone wanting to return to activity safely",
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                    <span className="text-slate-700">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2940&auto=format&fit=crop"
                  alt="Athletes training"
                  width={600}
                  height={400}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3 text-white">
                    <Users className="h-5 w-5" />
                    <span className="text-sm font-medium">
                      Built with clinicians & athletes
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust & Safety Section */}
      <section className="py-24 px-6 bg-slate-900">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-6">
              <Shield className="h-4 w-4" />
              Important Safety Information
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Your safety is our priority
            </h2>
            <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto">
              PhysicAI provides educational guidance to help you understand common 
              injury patterns. It is not a medical device and does not diagnose conditions.
            </p>
          </motion.div>

          <div className="mt-12 grid sm:grid-cols-2 gap-6">
            {[
              {
                icon: AlertTriangle,
                title: "Red Flag Screening",
                description: "We screen for serious symptoms that need immediate professional care and clearly guide you when to seek help.",
              },
              {
                icon: Shield,
                title: "Educational Only",
                description: "All recommendations are educational guidance. Always consult a healthcare provider for medical advice.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700"
              >
                <item.icon className="h-8 w-8 text-amber-500 mb-4" />
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-slate-400 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Ready to start your recovery?
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-xl mx-auto">
              Take the free assessment and get your personalized recovery plan in minutes.
            </p>

            <Link href="/assessment">
              <Button size="xl" className="mt-8 gap-2">
                Start Free Assessment
                <ChevronRight className="h-5 w-5" />
              </Button>
            </Link>

            <p className="mt-6 text-sm text-slate-400">
              No account required • Results saved locally • 100% private
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <Activity className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-slate-900">PhysicAI Therapy</span>
          </div>
          <p className="text-sm text-slate-500 text-center">
            Educational guidance only • Not medical advice • © 2024
          </p>
        </div>
      </footer>
    </div>
  );
}
