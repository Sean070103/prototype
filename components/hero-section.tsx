"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowRight, 
  TrendingUp, 
  Shield, 
  Zap, 
  Users, 
  Globe,
  CheckCircle,
  Star,
  Award,
  Sparkles
} from "lucide-react"
import { motion } from "framer-motion"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-premium-gradient">
      {/* Premium Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-black/3 dark:bg-white/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-gray-400/5 dark:bg-gray-600/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-gray-200/10 to-gray-300/10 dark:from-gray-700/10 dark:to-gray-600/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Premium Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:80px_80px] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)]"></div>

      <div className="relative z-10 container mx-auto px-8 py-20">
        <div className="text-center max-w-7xl mx-auto">
          {/* Premium Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <Badge variant="secondary" className="px-6 py-3 text-sm font-semibold bg-black/95 dark:bg-white/95 text-white dark:text-black backdrop-blur-md border border-gray-300/50 dark:border-gray-600/50 shadow-xl rounded-2xl">
              <Star className="w-4 h-4 mr-2 text-yellow-500" />
              Enterprise Partner Platform
              <Award className="w-4 h-4 ml-2 text-yellow-500" />
            </Badge>
          </motion.div>

          {/* Premium Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold tracking-tight text-gray-900 dark:text-white mb-8 leading-tight"
          >
            Transform Your
            <span className="block bg-gradient-to-r from-black via-gray-800 to-gray-600 dark:from-white dark:via-gray-200 dark:to-gray-400 bg-clip-text text-transparent mt-4">
              Business Partnership
            </span>
          </motion.h1>

          {/* Premium Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-3xl text-gray-600 dark:text-gray-300 mb-16 max-w-4xl mx-auto leading-relaxed font-light"
          >
            Streamline operations, maximize revenue, and scale your partnerships with our cutting-edge platform. 
            Built for modern enterprises that demand excellence.
          </motion.p>

          {/* Premium CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center mb-20"
          >
            <Button size="lg" className="btn-premium text-lg font-semibold px-10 py-4">
              Get Started Free
              <ArrowRight className="ml-3 w-5 h-5" />
            </Button>
            <Button variant="outline" size="lg" className="btn-premium-outline text-lg font-semibold px-10 py-4">
              Watch Demo
              <Sparkles className="ml-3 w-5 h-5" />
            </Button>
          </motion.div>

          {/* Premium Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20"
          >
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-3 group-hover:scale-110 transition-transform duration-300">500+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium uppercase tracking-wider">Active Partners</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-gray-200 mb-3 group-hover:scale-110 transition-transform duration-300">$2.5M+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium uppercase tracking-wider">Revenue Generated</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-bold text-gray-700 dark:text-gray-300 mb-3 group-hover:scale-110 transition-transform duration-300">99.9%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium uppercase tracking-wider">Uptime</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-bold text-gray-600 dark:text-gray-400 mb-3 group-hover:scale-110 transition-transform duration-300">24/7</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium uppercase tracking-wider">Support</div>
            </div>
          </motion.div>

          {/* Premium Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto mb-20"
          >
            <div className="text-center p-8 rounded-3xl bg-premium-glass border border-gray-200/30 dark:border-gray-700/30 hover:bg-white/90 dark:hover:bg-black/90 transition-all duration-500 transform hover:scale-105 shadow-xl hover:shadow-2xl group">
              <div className="w-20 h-20 bg-black dark:bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:shadow-3xl transition-all duration-300">
                <Zap className="w-10 h-10 text-white dark:text-black" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Lightning Fast</h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">Built with performance in mind. Handle thousands of transactions per second with zero latency.</p>
            </div>

            <div className="text-center p-8 rounded-3xl bg-premium-glass border border-gray-200/30 dark:border-gray-700/30 hover:bg-white/90 dark:hover:bg-black/90 transition-all duration-500 transform hover:scale-105 shadow-xl hover:shadow-2xl group">
              <div className="w-20 h-20 bg-gray-800 dark:bg-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:shadow-3xl transition-all duration-300">
                <Shield className="w-10 h-10 text-white dark:text-black" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Enterprise Security</h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">Bank-level security with SOC 2 compliance and end-to-end encryption for ultimate protection.</p>
            </div>

            <div className="text-center p-8 rounded-3xl bg-premium-glass border border-gray-200/30 dark:border-gray-700/30 hover:bg-white/90 dark:hover:bg-black/90 transition-all duration-500 transform hover:scale-105 shadow-xl hover:shadow-2xl group">
              <div className="w-20 h-20 bg-gray-600 dark:bg-gray-400 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:shadow-3xl transition-all duration-300">
                <TrendingUp className="w-10 h-10 text-white dark:text-black" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Scalable Growth</h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">Grow from startup to enterprise without missing a beat. Scale seamlessly as you expand.</p>
            </div>
          </motion.div>

          {/* Premium Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-20 pt-20 border-t border-gray-200/30 dark:border-gray-700/30"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 uppercase tracking-wider font-medium">Trusted by leading companies worldwide</p>
            <div className="flex flex-wrap justify-center items-center gap-12 opacity-70">
              <div className="w-32 h-16 bg-gray-200 dark:bg-gray-700 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">COMPANY A</span>
              </div>
              <div className="w-32 h-16 bg-gray-200 dark:bg-gray-700 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">COMPANY B</span>
              </div>
              <div className="w-32 h-16 bg-gray-200 dark:bg-gray-700 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">COMPANY C</span>
              </div>
              <div className="w-32 h-16 bg-gray-200 dark:bg-gray-700 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">COMPANY D</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Premium Floating Elements */}
      <div className="absolute top-1/4 left-10 w-4 h-4 bg-black/10 dark:bg-white/10 rounded-full animate-bounce"></div>
      <div className="absolute top-1/3 right-20 w-3 h-3 bg-gray-600/10 dark:bg-gray-400/10 rounded-full animate-bounce delay-1000"></div>
      <div className="absolute bottom-1/4 left-20 w-2 h-2 bg-gray-500/10 dark:bg-gray-500/10 rounded-full animate-bounce delay-2000"></div>
      <div className="absolute bottom-1/3 right-10 w-5 h-5 bg-gray-700/10 dark:bg-gray-300/10 rounded-full animate-bounce delay-1500"></div>
    </section>
  )
}
