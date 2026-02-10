export interface CampaignData {
  id: string
  name: string
  objective: string
  budget: number
  duration: number
  targetAudience: string
  platform: string
  status: 'draft' | 'active' | 'paused' | 'completed'
  createdAt: string
  metrics: {
    impressions: number
    clicks: number
    conversions: number
    spend: number
    ctr: number
    cpc: number
    roas: number
  }
}

export interface Integration {
  id: string
  name: string
  connected: boolean
  lastSync?: string
}

export interface Recommendation {
  id: string
  type: 'optimization' | 'budget' | 'audience' | 'timing' | 'content'
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  estimatedImprovement: string
  actionable: boolean
}

export interface AnalyticsData {
  timestamp: string
  impressions: number
  clicks: number
  conversions: number
  spend: number
}