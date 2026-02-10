'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Plus, Target, Calendar, DollarSign } from 'lucide-react'
import { CampaignData } from '@/types'

interface CampaignSetupProps {
  onCampaignCreate: (campaign: CampaignData) => void
  integrations: string[]
}

export default function CampaignSetup({ onCampaignCreate, integrations }: CampaignSetupProps) {
  const [formData, setFormData] = useState({
    name: '',
    objective: 'lead_generation',
    budget: '',
    duration: '7',
    targetAudience: '',
    platform: integrations[0] || 'email'
  })
  
  const [isCreating, setIsCreating] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim()) return
    
    setIsCreating(true)
    
    // Simulate campaign creation
    setTimeout(() => {
      const campaign: CampaignData = {
        id: Date.now().toString(),
        name: formData.name,
        objective: formData.objective,
        budget: parseFloat(formData.budget) || 1000,
        duration: parseInt(formData.duration),
        targetAudience: formData.targetAudience,
        platform: formData.platform,
        status: 'draft',
        createdAt: new Date().toISOString(),
        metrics: {
          impressions: 0,
          clicks: 0,
          conversions: 0,
          spend: 0,
          ctr: 0,
          cpc: 0,
          roas: 0
        }
      }
      
      onCampaignCreate(campaign)
      setIsCreating(false)
    }, 1500)
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-secondary">
          <Target className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-xl font-semibold">Campaign Setup</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Campaign Name */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Campaign Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            placeholder="Black Friday Email Campaign"
            required
          />
        </div>
        
        {/* Campaign Objective */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Campaign Objective
          </label>
          <select
            value={formData.objective}
            onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          >
            <option value="lead_generation">Lead Generation</option>
            <option value="brand_awareness">Brand Awareness</option>
            <option value="sales">Sales Conversion</option>
            <option value="engagement">Engagement</option>
          </select>
        </div>
        
        {/* Budget and Duration */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              <DollarSign className="w-4 h-4 inline mr-1" />
              Budget ($)
            </label>
            <input
              type="number"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="1000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              <Calendar className="w-4 h-4 inline mr-1" />
              Duration (days)
            </label>
            <input
              type="number"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="7"
            />
          </div>
        </div>
        
        {/* Target Audience */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Target Audience
          </label>
          <textarea
            value={formData.targetAudience}
            onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all h-20 resize-none"
            placeholder="E.g., Women aged 25-45, interested in fashion and online shopping"
          />
        </div>
        
        {/* Platform Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Platform
          </label>
          <select
            value={formData.platform}
            onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          >
            {integrations.length > 0 ? (
              integrations.map(platform => (
                <option key={platform} value={platform}>{platform}</option>
              ))
            ) : (
              <>
                <option value="email">Email Marketing</option>
                <option value="social">Social Media</option>
                <option value="search">Search Ads</option>
              </>
            )}
          </select>
        </div>
        
        {/* Submit Button */}
        <button
          type="submit"
          disabled={isCreating || !formData.name.trim()}
          className="w-full py-3 px-6 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-lg hover:from-primary/80 hover:to-secondary/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {isCreating ? (
            <>
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              <span>Creating Campaign...</span>
            </>
          ) : (
            <>
              <Play className="w-5 h-5" />
              <span>Create Campaign</span>
            </>
          )}
        </button>
      </form>
    </motion.div>
  )
}