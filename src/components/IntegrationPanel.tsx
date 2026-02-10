'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plug, Check, Plus, Mail, Facebook, Search, Zap, MessageSquare } from 'lucide-react'

interface IntegrationPanelProps {
  integrations: string[]
  onIntegrationsChange: (integrations: string[]) => void
}

const availableIntegrations = [
  {
    id: 'mailchimp',
    name: 'Mailchimp',
    icon: Mail,
    description: 'Email marketing and automation',
    category: 'Email',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    icon: MessageSquare,
    description: 'CRM and marketing platform',
    category: 'CRM',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 'zapier',
    name: 'Zapier',
    icon: Zap,
    description: 'Workflow automation',
    category: 'Automation',
    color: 'from-orange-400 to-yellow-400'
  },
  {
    id: 'facebook',
    name: 'Meta Ads',
    icon: Facebook,
    description: 'Facebook and Instagram advertising',
    category: 'Social',
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'google-ads',
    name: 'Google Ads',
    icon: Search,
    description: 'Search and display advertising',
    category: 'Search',
    color: 'from-green-500 to-blue-500'
  }
]

export default function IntegrationPanel({ integrations, onIntegrationsChange }: IntegrationPanelProps) {
  const [connecting, setConnecting] = useState<string | null>(null)
  
  const handleConnect = async (integrationId: string) => {
    setConnecting(integrationId)
    
    // Simulate connection process
    setTimeout(() => {
      if (!integrations.includes(integrationId)) {
        onIntegrationsChange([...integrations, integrationId])
      }
      setConnecting(null)
    }, 2000)
  }
  
  const handleDisconnect = (integrationId: string) => {
    onIntegrationsChange(integrations.filter(id => id !== integrationId))
  }
  
  const getStepNumber = (index: number) => {
    if (integrations.includes(availableIntegrations[index].id)) {
      return '✓'
    }
    return (integrations.length + 1).toString()
  }
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-card p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-accent to-primary">
            <Plug className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-semibold">Simple Integrations</h2>
        </div>
        <div className="text-sm text-gray-400">
          {integrations.length}/3 Connected
        </div>
      </div>
      
      <p className="text-gray-300 mb-6">
        Connect your marketing tools in just 3 simple steps. No complex setup required.
      </p>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {availableIntegrations.map((integration, index) => {
          const isConnected = integrations.includes(integration.id)
          const isConnecting = connecting === integration.id
          const Icon = integration.icon
          
          return (
            <motion.div
              key={integration.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-4 rounded-xl border transition-all cursor-pointer ${
                isConnected 
                  ? 'bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/30'
                  : 'bg-white/5 border-white/10 hover:border-white/20'
              }`}
              onClick={() => isConnected ? handleDisconnect(integration.id) : handleConnect(integration.id)}
            >
              {/* Step Number */}
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-xs font-bold">
                {getStepNumber(index)}
              </div>
              
              {/* Integration Icon */}
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${integration.color} p-2 mb-3`}>
                <Icon className="w-full h-full text-white" />
              </div>
              
              {/* Integration Info */}
              <h3 className="font-semibold mb-1">{integration.name}</h3>
              <p className="text-sm text-gray-400 mb-3">{integration.description}</p>
              
              {/* Connection Status */}
              <div className="flex items-center justify-between">
                <span className={`text-xs px-2 py-1 rounded-full ${
                  isConnected 
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-gray-500/20 text-gray-400'
                }`}>
                  {integration.category}
                </span>
                
                {isConnecting ? (
                  <div className="w-5 h-5 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
                ) : isConnected ? (
                  <Check className="w-5 h-5 text-green-400" />
                ) : (
                  <Plus className="w-5 h-5 text-gray-400" />
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
      
      {/* Integration Steps Guide */}
      <div className="mt-8 p-4 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg">
        <h3 className="font-semibold mb-3 flex items-center">
          <span className="mr-2">🚀</span>
          3-Step Integration Process
        </h3>
        <div className="space-y-2 text-sm text-gray-300">
          <div className="flex items-center">
            <span className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-xs font-bold mr-3">1</span>
            Click on your preferred marketing platform
          </div>
          <div className="flex items-center">
            <span className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-xs font-bold mr-3">2</span>
            Authenticate with your existing account
          </div>
          <div className="flex items-center">
            <span className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-xs font-bold mr-3">3</span>
            Start using AI features immediately
          </div>
        </div>
      </div>
    </motion.div>
  )
}