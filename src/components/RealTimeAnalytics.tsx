'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'
import { BarChart3, Eye, MousePointer, ShoppingCart, DollarSign, TrendingUp, Activity } from 'lucide-react'
import { CampaignData } from '@/types'

interface RealTimeAnalyticsProps {
  campaign: CampaignData | null
}

interface MetricData {
  time: string
  impressions: number
  clicks: number
  conversions: number
  spend: number
}

export default function RealTimeAnalytics({ campaign }: RealTimeAnalyticsProps) {
  const [metrics, setMetrics] = useState<MetricData[]>([])
  const [activeMetric, setActiveMetric] = useState<string>('impressions')
  const [isLive, setIsLive] = useState(false)
  
  useEffect(() => {
    if (campaign) {
      startRealTimeTracking()
    } else {
      setMetrics([])
      setIsLive(false)
    }
  }, [campaign])
  
  const startRealTimeTracking = () => {
    setIsLive(true)
    
    // Generate initial data
    const initialData = generateTimeSeriesData()
    setMetrics(initialData)
    
    // Simulate real-time updates
    const interval = setInterval(() => {
      setMetrics(prevMetrics => {
        const newTime = new Date().toLocaleTimeString('en-US', { 
          hour12: false,
          hour: '2-digit',
          minute: '2-digit'
        })
        
        const lastPoint = prevMetrics[prevMetrics.length - 1] || {
          impressions: 0, clicks: 0, conversions: 0, spend: 0
        }
        
        const newPoint: MetricData = {
          time: newTime,
          impressions: lastPoint.impressions + Math.floor(Math.random() * 50) + 10,
          clicks: lastPoint.clicks + Math.floor(Math.random() * 5) + 1,
          conversions: lastPoint.conversions + Math.floor(Math.random() * 2),
          spend: lastPoint.spend + Math.random() * 10 + 2
        }
        
        const updatedMetrics = [...prevMetrics.slice(-19), newPoint]
        return updatedMetrics
      })
    }, 3000)
    
    return () => clearInterval(interval)
  }
  
  const generateTimeSeriesData = (): MetricData[] => {
    const data = []
    const now = new Date()
    
    for (let i = 19; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60000)
      const timeStr = time.toLocaleTimeString('en-US', { 
        hour12: false,
        hour: '2-digit',
        minute: '2-digit'
      })
      
      data.push({
        time: timeStr,
        impressions: Math.floor(Math.random() * 200) + 100,
        clicks: Math.floor(Math.random() * 20) + 5,
        conversions: Math.floor(Math.random() * 5) + 1,
        spend: Math.random() * 50 + 10
      })
    }
    
    return data
  }
  
  const getCurrentMetrics = () => {
    if (!metrics.length || !campaign) {
      return {
        impressions: 0,
        clicks: 0,
        conversions: 0,
        spend: 0,
        ctr: 0,
        cpc: 0,
        roas: 0
      }
    }
    
    const latest = metrics[metrics.length - 1]
    const ctr = latest.impressions > 0 ? (latest.clicks / latest.impressions) * 100 : 0
    const cpc = latest.clicks > 0 ? latest.spend / latest.clicks : 0
    const roas = latest.spend > 0 ? (latest.conversions * 50) / latest.spend : 0 // Assuming $50 per conversion
    
    return {
      impressions: latest.impressions,
      clicks: latest.clicks,
      conversions: latest.conversions,
      spend: latest.spend,
      ctr,
      cpc,
      roas
    }
  }
  
  const metricCards = [
    {
      id: 'impressions',
      label: 'Impressions',
      value: getCurrentMetrics().impressions.toLocaleString(),
      icon: Eye,
      color: 'from-blue-500 to-blue-600',
      change: '+12.5%'
    },
    {
      id: 'clicks',
      label: 'Clicks',
      value: getCurrentMetrics().clicks.toLocaleString(),
      icon: MousePointer,
      color: 'from-green-500 to-green-600',
      change: '+8.3%'
    },
    {
      id: 'conversions',
      label: 'Conversions',
      value: getCurrentMetrics().conversions.toLocaleString(),
      icon: ShoppingCart,
      color: 'from-purple-500 to-purple-600',
      change: '+15.2%'
    },
    {
      id: 'spend',
      label: 'Spend',
      value: `$${getCurrentMetrics().spend.toFixed(2)}`,
      icon: DollarSign,
      color: 'from-red-500 to-red-600',
      change: '+5.7%'
    }
  ]
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-card p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-accent to-secondary">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-semibold">Real-Time Analytics</h2>
        </div>
        
        {isLive && (
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm text-green-400">Live</span>
          </div>
        )}
      </div>
      
      {!campaign ? (
        <div className="text-center py-12">
          <Activity className="w-12 h-12 text-gray-500 mx-auto mb-4 opacity-50" />
          <p className="text-gray-400">
            Start a campaign to see real-time analytics
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-2 gap-4">
            {metricCards.map((metric) => {
              const IconComponent = metric.icon
              return (
                <motion.div
                  key={metric.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`p-4 rounded-lg bg-gradient-to-br ${metric.color} cursor-pointer transition-transform hover:scale-105 ${
                    activeMetric === metric.id ? 'ring-2 ring-white/20' : ''
                  }`}
                  onClick={() => setActiveMetric(metric.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <IconComponent className="w-5 h-5 text-white/80" />
                    <span className="text-xs text-white/80 bg-white/20 px-2 py-1 rounded-full">
                      {metric.change}
                    </span>
                  </div>
                  <div className="text-xl font-bold text-white mb-1">
                    {metric.value}
                  </div>
                  <div className="text-sm text-white/80">
                    {metric.label}
                  </div>
                </motion.div>
              )
            })}
          </div>
          
          {/* Performance Ratios */}
          <div className="grid grid-cols-3 gap-4 p-4 bg-white/5 rounded-lg">
            <div className="text-center">
              <div className="text-lg font-semibold text-accent">
                {getCurrentMetrics().ctr.toFixed(2)}%
              </div>
              <div className="text-sm text-gray-400">CTR</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-accent">
                ${getCurrentMetrics().cpc.toFixed(2)}
              </div>
              <div className="text-sm text-gray-400">CPC</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-accent">
                {getCurrentMetrics().roas.toFixed(1)}x
              </div>
              <div className="text-sm text-gray-400">ROAS</div>
            </div>
          </div>
          
          {/* Real-Time Chart */}
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metrics}>
                <defs>
                  <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="time" 
                  stroke="#9CA3AF"
                  fontSize={12}
                  tickMargin={8}
                />
                <YAxis 
                  stroke="#9CA3AF"
                  fontSize={12}
                  tickMargin={8}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey={activeMetric}
                  stroke="#22d3ee"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorMetric)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          {/* Campaign Health */}
          <div className="p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-green-400 mb-1">
                  Campaign Health: Excellent
                </h3>
                <p className="text-sm text-gray-300">
                  All metrics performing above industry averages
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-400" />
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}