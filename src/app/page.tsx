'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import CampaignSetup from '@/components/CampaignSetup'
import IntegrationPanel from '@/components/IntegrationPanel'
import AIRecommendations from '@/components/AIRecommendations'
import RealTimeAnalytics from '@/components/RealTimeAnalytics'
import { CampaignData } from '@/types'

export default function Home() {
  const [activeCampaign, setActiveCampaign] = useState<CampaignData | null>(null)
  const [integrations, setIntegrations] = useState<string[]>([])
  
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-slate-900 to-slate-800">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">AI-Powered</span>
              <br />
              Marketing Automation
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Simplify integrations, optimize campaigns, and get real-time insights 
              with our intuitive AI marketing platform.
            </p>
          </div>
          
          {/* Main Dashboard */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Campaign Setup */}
            <div className="lg:col-span-1">
              <CampaignSetup 
                onCampaignCreate={setActiveCampaign}
                integrations={integrations}
              />
            </div>
            
            {/* Middle Column - AI Recommendations */}
            <div className="lg:col-span-1">
              <AIRecommendations 
                campaign={activeCampaign}
                integrations={integrations}
              />
            </div>
            
            {/* Right Column - Analytics */}
            <div className="lg:col-span-1">
              <RealTimeAnalytics 
                campaign={activeCampaign}
              />
            </div>
          </div>
          
          {/* Integration Panel */}
          <div className="mt-12">
            <IntegrationPanel 
              integrations={integrations}
              onIntegrationsChange={setIntegrations}
            />
          </div>
        </div>
      </section>
    </main>
  )
}