'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Brain, TrendingUp, Target, Clock, DollarSign, Users, Lightbulb, ChevronRight } from 'lucide-react'
import { CampaignData } from '@/types'

interface AIRecommendationsProps {
  campaign: CampaignData | null
  integrations: string[]
}

interface Recommendation {
  id: string
  type: 'optimization' | 'budget' | 'audience' | 'timing' | 'content'
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  estimatedImprovement: string
  actionable: boolean
}

export default function AIRecommendations({ campaign, integrations }: AIRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedRec, setSelectedRec] = useState<string | null>(null)
  
  useEffect(() => {
    if (campaign) {
      generateRecommendations(campaign)
    } else {
      setRecommendations([])
    }
  }, [campaign, integrations])
  
  const generateRecommendations = async (campaignData: CampaignData) => {
    setLoading(true)
    
    // Simulate AI analysis
    setTimeout(() => {
      const recs: Recommendation[] = [
        {
          id: '1',
          type: 'optimization',
          title: 'Optimize Send Time',
          description: 'Based on your audience behavior, emails sent at 10:00 AM on Tuesdays have 34% higher open rates.',
          impact: 'high',
          estimatedImprovement: '+34% open rates',
          actionable: true
        },
        {
          id: '2', 
          type: 'audience',
          title: 'Refine Target Audience',
          description: 'Add "frequent online shoppers" segment to increase conversion likelihood by 28%.',
          impact: 'high',
          estimatedImprovement: '+28% conversions',
          actionable: true
        },
        {
          id: '3',
          type: 'budget',
          title: 'Budget Reallocation',
          description: 'Shift 20% of budget to mobile users for better ROAS based on current performance.',
          impact: 'medium',
          estimatedImprovement: '+15% ROAS',
          actionable: true
        },
        {
          id: '4',
          type: 'content',
          title: 'A/B Test Subject Lines',
          description: 'Test personalized vs. urgency-based subject lines to improve engagement.',
          impact: 'medium',
          estimatedImprovement: '+12% CTR',
          actionable: true
        }
      ]
      
      setRecommendations(recs)
      setLoading(false)
    }, 2000)
  }
  
  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-green-400 bg-green-500/20'
      case 'medium': return 'text-yellow-400 bg-yellow-500/20'
      case 'low': return 'text-gray-400 bg-gray-500/20'
      default: return 'text-gray-400 bg-gray-500/20'
    }
  }
  
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'optimization': return TrendingUp
      case 'budget': return DollarSign
      case 'audience': return Users
      case 'timing': return Clock
      case 'content': return Target
      default: return Lightbulb
    }
  }
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-card p-6 h-fit"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 rounded-lg bg-gradient-to-br from-secondary to-accent">
          <Brain className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-xl font-semibold">AI Optimization</h2>
      </div>
      
      {!campaign ? (
        <div className="text-center py-8">
          <Brain className="w-12 h-12 text-gray-500 mx-auto mb-4 opacity-50" />
          <p className="text-gray-400">
            Create a campaign to get personalized AI recommendations
          </p>
        </div>
      ) : loading ? (
        <div className="text-center py-8">
          <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">
            AI analyzing your campaign...
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Performance Impact Summary */}
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-4 mb-6">
            <h3 className="font-semibold mb-2 flex items-center">
              <TrendingUp className="w-4 h-4 mr-2 text-accent" />
              Expected Impact
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-400">Open Rate:</span>
                <span className="ml-2 text-green-400 font-medium">+34%</span>
              </div>
              <div>
                <span className="text-gray-400">Conversions:</span>
                <span className="ml-2 text-green-400 font-medium">+28%</span>
              </div>
              <div>
                <span className="text-gray-400">ROAS:</span>
                <span className="ml-2 text-green-400 font-medium">+15%</span>
              </div>
              <div>
                <span className="text-gray-400">CTR:</span>
                <span className="ml-2 text-green-400 font-medium">+12%</span>
              </div>
            </div>
          </div>
          
          {/* Recommendations List */}
          {recommendations.map((rec, index) => {
            const IconComponent = getTypeIcon(rec.type)
            const isSelected = selectedRec === rec.id
            
            return (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-lg border transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-primary/10 border-primary/30' 
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
                onClick={() => setSelectedRec(isSelected ? null : rec.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <IconComponent className="w-4 h-4 text-accent" />
                      <h3 className="font-medium">{rec.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${getImpactColor(rec.impact)}`}>
                        {rec.impact} impact
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-400 mb-2">
                      {rec.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-accent">
                        {rec.estimatedImprovement}
                      </span>
                      
                      {rec.actionable && (
                        <button className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full hover:bg-primary/30 transition-colors">
                          Apply Now
                        </button>
                      )}
                    </div>
                  </div>
                  
                  <ChevronRight 
                    className={`w-4 h-4 text-gray-400 transition-transform ml-2 ${
                      isSelected ? 'rotate-90' : ''
                    }`} 
                  />
                </div>
                
                {/* Expanded Details */}
                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 pt-4 border-t border-white/10"
                  >
                    <h4 className="font-medium mb-2">Implementation Steps:</h4>
                    <div className="space-y-2 text-sm text-gray-400">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-primary/20 rounded-full flex items-center justify-center text-xs mr-3">1</div>
                        Configure optimization settings in your campaign
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-primary/20 rounded-full flex items-center justify-center text-xs mr-3">2</div>
                        AI will automatically apply changes
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-primary/20 rounded-full flex items-center justify-center text-xs mr-3">3</div>
                        Monitor results in real-time analytics
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
          
          {/* Apply All Button */}
          <button className="w-full mt-6 py-3 px-6 bg-gradient-to-r from-accent to-primary text-white font-medium rounded-lg hover:from-accent/80 hover:to-primary/80 transition-all flex items-center justify-center space-x-2">
            <Brain className="w-5 h-5" />
            <span>Apply All High Impact Recommendations</span>
          </button>
        </div>
      )}
    </motion.div>
  )
}