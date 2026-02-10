'use client'

import { motion } from 'framer-motion'
import { Bot, Settings, User } from 'lucide-react'

export default function Header() {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 glass-card border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-secondary">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">
              AI Marketing Pro
            </span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-300 hover:text-accent transition-colors">
              Dashboard
            </a>
            <a href="#" className="text-gray-300 hover:text-accent transition-colors">
              Campaigns
            </a>
            <a href="#" className="text-gray-300 hover:text-accent transition-colors">
              Analytics
            </a>
            <a href="#" className="text-gray-300 hover:text-accent transition-colors">
              Integrations
            </a>
          </nav>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
              <Settings className="w-5 h-5 text-gray-400" />
            </button>
            <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
              <User className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  )
}