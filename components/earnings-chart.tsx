"use client"

import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer as ResponsiveContainerType } from "recharts"

const data = [
  { month: "Jan", earnings: 2400, commission: 360, growth: "+12%" },
  { month: "Feb", earnings: 1398, commission: 210, growth: "+8%" },
  { month: "Mar", earnings: 9800, commission: 1470, growth: "+45%" },
  { month: "Apr", earnings: 3908, commission: 586, growth: "+18%" },
  { month: "May", earnings: 4800, commission: 720, growth: "+22%" },
  { month: "Jun", earnings: 3800, commission: 570, growth: "+15%" },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-black p-4 rounded-xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm">
        <p className="font-semibold text-gray-900 dark:text-white mb-2">{label}</p>
        <div className="space-y-1">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Earnings: <span className="font-bold">${payload[0].value?.toLocaleString()}</span>
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Commission: <span className="font-bold">${payload[1].value?.toLocaleString()}</span>
          </p>
        </div>
      </div>
    )
  }
  return null
}

export function EarningsChart() {
  return (
    <div className="h-[350px] w-full relative">
      {/* Chart Header */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-black dark:bg-white rounded-full"></div>
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Earnings</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-gray-600 dark:bg-gray-400 rounded-full"></div>
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Commission</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 40, right: 20, left: 20, bottom: 20 }}>
          <defs>
            <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#000000" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#000000" stopOpacity={0.1}/>
            </linearGradient>
            <linearGradient id="commissionGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#404040" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#404040" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          
          <CartesianGrid 
            strokeDasharray="3 3" 
            className="stroke-gray-200 dark:stroke-gray-700" 
            opacity={0.5}
          />
          
          <XAxis 
            dataKey="month" 
            className="text-gray-500 dark:text-gray-400" 
            fontSize={12}
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#6B7280' }}
          />
          
          <YAxis 
            className="text-gray-500 dark:text-gray-400" 
            fontSize={12}
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#6B7280' }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          />
          
          <Tooltip content={<CustomTooltip />} />
          
          <Area
            type="monotone"
            dataKey="earnings"
            stackId="1"
            stroke="#000000"
            strokeWidth={3}
            fill="url(#earningsGradient)"
            fillOpacity={1}
            className="animate-fade-in"
          />
          
          <Area
            type="monotone"
            dataKey="commission"
            stackId="1"
            stroke="#404040"
            strokeWidth={3}
            fill="url(#commissionGradient)"
            fillOpacity={1}
            className="animate-fade-in"
            style={{ animationDelay: '0.2s' }}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Growth Indicators */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500 dark:text-gray-400">
        {data.map((item, index) => (
          <div key={index} className="text-center">
            <div className="font-medium text-gray-700 dark:text-gray-300">{item.growth}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
