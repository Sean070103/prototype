"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  DollarSign,
  Package,
  ShoppingCart,
  TrendingUp,
  CreditCard,
  Settings,
  BarChart3,
  Plus,
  Bell,
  Search,
  ArrowUpRight,
  Users,
  Target,
  Zap
} from "lucide-react"
import { EarningsChart } from "@/components/earnings-chart"
import { ProductsTable } from "@/components/products-table"
import { OrdersTable } from "@/components/orders-table"
import { AutomationStatus } from "@/components/automation-status"

export function PartnerDashboard() {
  return (
    <div className="min-h-screen bg-premium-gradient">
      {/* Premium Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/95 dark:bg-black/95 border-b border-gray-200/30 dark:border-gray-700/30 shadow-xl">
        <div className="container mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-black dark:bg-white rounded-2xl flex items-center justify-center shadow-2xl">
                  <Zap className="w-6 h-6 text-white dark:text-black" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                    Partner Dashboard
                  </h1>
                  <p className="text-muted-foreground font-medium flex items-center gap-2">
                    <span className="w-3 h-3 bg-black dark:bg-white rounded-full"></span>
                    Welcome back, Acme Corp
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="h-12 w-12 p-0 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors rounded-xl">
                <Search className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="h-12 w-12 p-0 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative rounded-xl">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-black dark:bg-white rounded-full"></span>
              </Button>
              <Badge variant="secondary" className="bg-black dark:bg-white text-white dark:text-black px-5 py-3 font-medium border-0 shadow-xl rounded-xl">
                <CreditCard className="w-4 h-4 mr-2" />
                Stripe Connected
              </Badge>
              <Button variant="outline" size="sm" className="font-medium bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 transition-all duration-200 hover:border-black dark:hover:border-white px-5 py-3 rounded-xl">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-8 py-16">
        {/* Premium Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Card className="group relative overflow-hidden card-premium hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3">
            <div className="absolute top-0 right-0 w-40 h-40 bg-black/3 dark:bg-white/3 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 relative z-10">
              <CardTitle className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                Total Earnings
              </CardTitle>
              <div className="h-14 w-14 rounded-2xl bg-black dark:bg-white flex items-center justify-center shadow-2xl">
                <DollarSign className="h-7 w-7 text-white dark:text-black" />
              </div>
            </CardHeader>
            <CardContent className="space-y-3 relative z-10">
              <div className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">$12,847.50</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                <ArrowUpRight className="w-4 h-4" />
                <span className="font-semibold">+12.5%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card className="group relative overflow-hidden card-premium hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gray-400/3 dark:bg-gray-600/3 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 relative z-10">
              <CardTitle className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                Active Products
              </CardTitle>
              <div className="h-14 w-14 rounded-2xl bg-gray-800 dark:bg-gray-200 flex items-center justify-center shadow-2xl">
                <Package className="h-7 w-7 text-white dark:text-black" />
              </div>
            </CardHeader>
            <CardContent className="space-y-3 relative z-10">
              <div className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">24</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                <ArrowUpRight className="w-4 h-4" />
                <span className="font-semibold">+3</span> added this week
              </p>
            </CardContent>
          </Card>

          <Card className="group relative overflow-hidden card-premium hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gray-500/3 dark:bg-gray-500/3 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 relative z-10">
              <CardTitle className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                Orders This Month
              </CardTitle>
              <div className="h-14 w-14 rounded-2xl bg-gray-600 dark:bg-gray-400 flex items-center justify-center shadow-2xl">
                <ShoppingCart className="h-7 w-7 text-white dark:text-black" />
              </div>
            </CardHeader>
            <CardContent className="space-y-3 relative z-10">
              <div className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">156</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                <ArrowUpRight className="w-4 h-4" />
                <span className="font-semibold">+8.2%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card className="group relative overflow-hidden card-premium hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gray-600/3 dark:bg-gray-400/3 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 relative z-10">
              <CardTitle className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                Conversion Rate
              </CardTitle>
              <div className="h-14 w-14 rounded-2xl bg-gray-700 dark:bg-gray-300 flex items-center justify-center shadow-2xl">
                <TrendingUp className="h-7 w-7 text-white dark:text-black" />
              </div>
            </CardHeader>
            <CardContent className="space-y-3 relative z-10">
              <div className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">3.2%</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                <ArrowUpRight className="w-4 h-4" />
                <span className="font-semibold">+0.4%</span> from last month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Premium Tabs */}
        <Tabs defaultValue="overview" className="space-y-10">
          <TabsList className="grid w-full grid-cols-5 lg:w-[700px] h-16 p-1 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-3xl border border-gray-200/50 dark:border-gray-700/50 shadow-xl">
            <TabsTrigger
              value="overview"
              className="font-semibold data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black data-[state=active]:shadow-xl rounded-2xl transition-all duration-300 text-base"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="products"
              className="font-semibold data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black data-[state=active]:shadow-xl rounded-2xl transition-all duration-300 text-base"
            >
              Products
            </TabsTrigger>
            <TabsTrigger
              value="orders"
              className="font-semibold data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black data-[state=active]:shadow-xl rounded-2xl transition-all duration-300 text-base"
            >
              Orders
            </TabsTrigger>
            <TabsTrigger
              value="analytics"
              className="font-semibold data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black data-[state=active]:shadow-xl rounded-2xl transition-all duration-300 text-base"
            >
              Analytics
            </TabsTrigger>
            <TabsTrigger
              value="automation"
              className="font-semibold data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-white dark:data-[state=active]:text-black data-[state=active]:shadow-xl rounded-2xl transition-all duration-300 text-base"
            >
              Automation
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <Card className="lg:col-span-2 card-premium shadow-2xl">
                <CardHeader className="pb-6">
                  <CardTitle className="flex items-center gap-3 text-2xl font-bold">
                    <div className="h-12 w-12 rounded-2xl bg-black dark:bg-white flex items-center justify-center shadow-2xl">
                      <BarChart3 className="w-6 h-6 text-white dark:text-black" />
                    </div>
                    Earnings Overview
                  </CardTitle>
                  <CardDescription className="text-lg text-gray-600 dark:text-gray-300">
                    Your earnings and commission breakdown over the last 6 months
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <EarningsChart />
                </CardContent>
              </Card>

              <div className="space-y-8">
                <Card className="card-premium shadow-xl">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl font-bold flex items-center gap-3">
                      <Users className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                      Recent Activity
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-300">Latest orders and updates</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-start gap-4 p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                      <div className="h-4 w-4 rounded-full bg-black dark:bg-white mt-2"></div>
                      <div className="flex-1 space-y-2">
                        <p className="font-semibold text-sm text-gray-900 dark:text-white">New order #1234</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Website Development - $2,500</p>
                      </div>
                      <Badge className="bg-black dark:bg-white text-white dark:text-black font-medium border-0 rounded-xl">
                        Completed
                      </Badge>
                    </div>
                    <div className="flex items-start gap-4 p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                      <div className="h-4 w-4 rounded-full bg-gray-600 dark:bg-gray-400 mt-2"></div>
                      <div className="flex-1 space-y-2">
                        <p className="font-semibold text-sm text-gray-900 dark:text-white">Product updated</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">SEO Audit - Margin adjusted</p>
                      </div>
                      <Badge variant="outline" className="font-medium border-gray-600 dark:border-gray-400 text-gray-700 dark:text-gray-300 rounded-xl">
                        Updated
                      </Badge>
                    </div>
                    <div className="flex items-start gap-4 p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                      <div className="h-4 w-4 rounded-full bg-gray-500 dark:bg-gray-500 mt-2"></div>
                      <div className="flex-1 space-y-2">
                        <p className="font-semibold text-sm text-gray-900 dark:text-white">Payment received</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Commission: $375.00</p>
                      </div>
                      <Badge className="bg-gray-700 dark:bg-gray-300 text-white dark:text-black font-medium border-0 rounded-xl">Paid</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-premium shadow-xl">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl font-bold flex items-center gap-3">
                      <Target className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                      Payment Setup
                    </CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-300">Stripe Connect integration status</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">Account Verification</span>
                        <Badge className="bg-black dark:bg-white text-white dark:text-black font-medium border-0 rounded-xl">Complete</Badge>
                      </div>
                      <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">Bank Account</span>
                        <Badge className="bg-black dark:bg-white text-white dark:text-black font-medium border-0 rounded-xl">Connected</Badge>
                      </div>
                      <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">Tax Information</span>
                        <Badge className="bg-black dark:bg-white text-white dark:text-black font-medium border-0 rounded-xl">Submitted</Badge>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Progress value={100} className="w-full h-3 bg-gray-100 dark:bg-gray-800 rounded-xl" />
                      <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                        All setup complete. Payments will be automatically transferred.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="products">
            <Card className="card-premium shadow-2xl">
              <CardHeader className="pb-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <CardTitle className="text-2xl font-bold flex items-center gap-3">
                      <Package className="w-7 h-7 text-gray-700 dark:text-gray-300" />
                      Product Management
                    </CardTitle>
                    <CardDescription className="text-lg text-gray-600 dark:text-gray-300">Manage your product margins and pricing</CardDescription>
                  </div>
                  <Button className="btn-premium font-semibold">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Product
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ProductsTable />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders">
            <Card className="card-premium shadow-2xl">
              <CardHeader className="pb-6">
                <CardTitle className="text-2xl font-bold flex items-center gap-3">
                  <ShoppingCart className="w-7 h-7 text-gray-700 dark:text-gray-300" />
                  Order History
                </CardTitle>
                <CardDescription className="text-lg text-gray-600 dark:text-gray-300">Track all your orders and their payment status</CardDescription>
              </CardHeader>
              <CardContent>
                <OrdersTable />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <Card className="card-premium shadow-xl">
                <CardHeader className="pb-6">
                  <CardTitle className="text-2xl font-bold flex items-center gap-3">
                    <BarChart3 className="w-7 h-7 text-gray-700 dark:text-gray-300" />
                    Performance Metrics
                  </CardTitle>
                  <CardDescription className="text-lg text-gray-600 dark:text-gray-300">Key performance indicators</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">Average Order Value</span>
                    <span className="font-bold text-gray-700 dark:text-gray-300">$1,247</span>
                  </div>
                  <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">Customer Lifetime Value</span>
                    <span className="font-bold text-gray-700 dark:text-gray-300">$3,890</span>
                  </div>
                  <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">Repeat Customer Rate</span>
                    <span className="font-bold text-gray-700 dark:text-gray-300">34%</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-premium shadow-xl">
                <CardHeader className="pb-6">
                  <CardTitle className="text-2xl font-bold flex items-center gap-3">
                    <TrendingUp className="w-7 h-7 text-gray-700 dark:text-gray-300" />
                    Top Products
                  </CardTitle>
                  <CardDescription className="text-lg text-gray-600 dark:text-gray-300">Best performing products this month</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">Website Development</span>
                    <span className="font-bold text-gray-700 dark:text-gray-300">$8,500</span>
                  </div>
                  <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">SEO Audit</span>
                    <span className="font-bold text-gray-700 dark:text-gray-300">$2,100</span>
                  </div>
                  <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">Brand Strategy</span>
                    <span className="font-bold text-gray-700 dark:text-gray-300">$1,800</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="automation">
            <div className="space-y-8">
              <AutomationStatus />

              <Card className="card-premium shadow-xl">
                <CardHeader className="pb-6">
                  <CardTitle className="text-2xl font-bold flex items-center gap-3">
                    <Zap className="w-7 h-7 text-gray-700 dark:text-gray-300" />
                    Workflow Settings
                  </CardTitle>
                  <CardDescription className="text-lg text-gray-600 dark:text-gray-300">
                    Configure your automated workflows and notifications
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                    <div>
                      <p className="font-medium text-sm text-gray-900 dark:text-white">Email Notifications</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Receive emails for new orders and payments</p>
                    </div>
                    <Badge className="bg-black dark:bg-white text-white dark:text-black font-medium border-0 rounded-xl">Enabled</Badge>
                  </div>
                  <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                    <div>
                      <p className="font-medium text-sm text-gray-900 dark:text-white">Auto Payment Processing</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Automatically process commission transfers</p>
                    </div>
                    <Badge className="bg-black dark:bg-white text-white dark:text-black font-medium border-0 rounded-xl">Enabled</Badge>
                  </div>
                  <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/30 dark:border-gray-700/30">
                    <div>
                      <p className="font-medium text-sm text-gray-900 dark:text-white">Daily Reports</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Receive daily performance summaries</p>
                    </div>
                    <Badge className="bg-black dark:bg-white text-white dark:text-black font-medium border-0 rounded-xl">Enabled</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
