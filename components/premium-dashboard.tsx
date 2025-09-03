"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  DollarSign,
  TrendingUp,
  Users,
  Target,
  BarChart3,
  PieChart,
  Activity,
  Zap,
  Clock,
  CheckCircle,
  AlertCircle,
  Info,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/components/ui/toast"
import { Modal, ModalTrigger } from "@/components/ui/modal"

// Mock data for demonstration
const mockData = {
  revenue: {
    current: 124750,
    previous: 110500,
    change: 12.9,
    trend: "up"
  },
  users: {
    current: 2847,
    previous: 2650,
    change: 7.4,
    trend: "up"
  },
  conversion: {
    current: 3.2,
    previous: 2.8,
    change: 14.3,
    trend: "up"
  },
  orders: {
    current: 156,
    previous: 142,
    change: 9.9,
    trend: "up"
  }
}

const recentActivities = [
  {
    id: 1,
    type: "order",
    title: "New Order #1234",
    description: "Website Development - $2,500",
    status: "completed",
    time: "2 minutes ago",
    icon: CheckCircle
  },
  {
    id: 2,
    type: "payment",
    title: "Payment Received",
    description: "Commission: $375.00",
    status: "success",
    time: "15 minutes ago",
    icon: CheckCircle
  },
  {
    id: 3,
    type: "alert",
    title: "Low Stock Alert",
    description: "SEO Audit package running low",
    status: "warning",
    time: "1 hour ago",
    icon: AlertCircle
  },
  {
    id: 4,
    type: "info",
    title: "System Update",
    description: "New features deployed",
    status: "info",
    time: "2 hours ago",
    icon: Info
  }
]

const performanceMetrics = [
  { label: "Page Load Time", value: "0.8s", target: "1.0s", status: "excellent" },
  { label: "Uptime", value: "99.9%", target: "99.5%", status: "excellent" },
  { label: "Response Time", value: "120ms", target: "200ms", status: "good" },
  { label: "Error Rate", value: "0.1%", target: "0.5%", status: "excellent" }
]

export function PremiumDashboard() {
  const [isLoading, setIsLoading] = useState(true)
  const [selectedMetric, setSelectedMetric] = useState("revenue")
  const [showMetricsModal, setShowMetricsModal] = useState(false)
  const { addToast } = useToast()

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false)
      addToast({
        type: "success",
        title: "Dashboard Loaded",
        message: "All metrics are up to date",
        duration: 3000
      })
    }, 1500)

    return () => clearTimeout(timer)
  }, [addToast])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "text-green-600 dark:text-green-400"
      case "good": return "text-blue-600 dark:text-blue-400"
      case "warning": return "text-yellow-600 dark:text-yellow-400"
      case "critical": return "text-red-600 dark:text-red-400"
      default: return "text-gray-600 dark:text-gray-400"
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-premium-gradient flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="w-20 h-20 bg-black dark:bg-white rounded-3xl flex items-center justify-center mx-auto animate-premium-bounce">
            <Zap className="w-10 h-10 text-white dark:text-black" />
          </div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full w-48 mx-auto animate-premium-loading"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full w-32 mx-auto animate-premium-loading"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-premium-gradient">
      {/* Premium Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-white/95 dark:bg-black/95 border-b border-gray-200/30 dark:border-gray-700/30 shadow-xl"
      >
        <div className="container mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-black dark:bg-white rounded-2xl flex items-center justify-center shadow-2xl">
                  <Zap className="w-6 h-6 text-white dark:text-black" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                    Premium Dashboard
                  </h1>
                  <p className="text-muted-foreground font-medium flex items-center gap-2">
                    <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                    Live - All systems operational
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" className="btn-premium-outline">
                <Clock className="w-4 h-4 mr-2" />
                Last Updated: Now
              </Button>
              <Button 
                onClick={() => setShowMetricsModal(true)}
                className="btn-premium"
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                View Metrics
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-8 py-16">
        {/* Premium Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {Object.entries(mockData).map(([key, data], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Card className="group relative overflow-hidden card-premium hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3">
                <div className="absolute top-0 right-0 w-40 h-40 bg-black/3 dark:bg-white/3 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 relative z-10">
                  <CardTitle className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </CardTitle>
                  <div className="h-14 w-14 rounded-2xl bg-black dark:bg-white flex items-center justify-center shadow-2xl">
                    {key === 'revenue' && <DollarSign className="h-7 w-7 text-white dark:text-black" />}
                    {key === 'users' && <Users className="h-7 w-7 text-white dark:text-black" />}
                    {key === 'conversion' && <Target className="h-7 w-7 text-white dark:text-black" />}
                    {key === 'orders' && <TrendingUp className="h-7 w-7 text-white dark:text-black" />}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 relative z-10">
                  <div className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {key === 'revenue' ? formatCurrency(data.current) : 
                     key === 'conversion' ? `${data.current}%` : 
                     data.current.toLocaleString()}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                    <TrendingUp className={`w-4 h-4 ${data.trend === 'up' ? 'text-green-500' : 'text-red-500'}`} />
                    <span className="font-semibold">{data.change}%</span> from last month
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Performance Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <Card className="card-premium shadow-2xl">
            <CardHeader className="pb-6">
              <CardTitle className="flex items-center gap-3 text-2xl font-bold">
                <div className="h-12 w-12 rounded-2xl bg-black dark:bg-white flex items-center justify-center shadow-2xl">
                  <Activity className="w-6 h-6 text-white dark:text-black" />
                </div>
                System Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {performanceMetrics.map((metric, index) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {metric.label}
                      </span>
                      <span className={`text-sm font-bold ${getStatusColor(metric.status)}`}>
                        {metric.value}
                      </span>
                    </div>
                    <Progress 
                      value={metric.status === 'excellent' ? 100 : metric.status === 'good' ? 85 : 70} 
                      className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-xl"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Target: {metric.target}
                    </p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10"
        >
          <Card className="card-premium shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-bold flex items-center gap-3">
                <Clock className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <AnimatePresence>
                {recentActivities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30 hover:bg-white/90 dark:hover:bg-black/90 transition-all duration-300"
                  >
                    <div className={`h-4 w-4 rounded-full mt-2 ${
                      activity.status === 'completed' || activity.status === 'success' ? 'bg-green-500' :
                      activity.status === 'warning' ? 'bg-yellow-500' :
                      activity.status === 'info' ? 'bg-blue-500' : 'bg-gray-500'
                    }`}></div>
                    <div className="flex-1 space-y-1">
                      <p className="font-semibold text-sm text-gray-900 dark:text-white">{activity.title}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{activity.description}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                    </div>
                    <Badge className={`${
                      activity.status === 'completed' || activity.status === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      activity.status === 'warning' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                      activity.status === 'info' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                    } font-medium border-0 rounded-xl`}>
                      {activity.status}
                    </Badge>
                  </motion.div>
                ))}
              </AnimatePresence>
            </CardContent>
          </Card>

          <Card className="card-premium shadow-xl">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-bold flex items-center gap-3">
                <PieChart className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Button className="btn-premium w-full h-20 text-center flex flex-col items-center justify-center gap-2">
                  <BarChart3 className="w-6 h-6" />
                  <span className="text-sm">Analytics</span>
                </Button>
                <Button variant="outline" className="btn-premium-outline w-full h-20 text-center flex flex-col items-center justify-center gap-2">
                  <Users className="w-6 h-6" />
                  <span className="text-sm">Users</span>
                </Button>
                <Button variant="outline" className="btn-premium-outline w-full h-20 text-center flex flex-col items-center justify-center gap-2">
                  <Target className="w-6 h-6" />
                  <span className="text-sm">Goals</span>
                </Button>
                <Button variant="outline" className="btn-premium-outline w-full h-20 text-center flex flex-col items-center justify-center gap-2">
                  <Zap className="w-6 h-6" />
                  <span className="text-sm">Automate</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Metrics Modal */}
      <Modal
        isOpen={showMetricsModal}
        onClose={() => setShowMetricsModal(false)}
        title="Detailed Performance Metrics"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {performanceMetrics.map((metric) => (
              <div key={metric.label} className="p-4 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{metric.label}</h4>
                <div className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-2">{metric.value}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Target: {metric.target}</div>
                <div className={`text-xs font-medium mt-1 ${getStatusColor(metric.status)}`}>
                  Status: {metric.status}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Button 
              onClick={() => setShowMetricsModal(false)}
              className="btn-premium"
            >
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
