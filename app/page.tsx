'use client';
import React, { useState } from 'react';
import { Calendar, Settings, BarChart3, Sparkles, Video, FileText, CheckCircle2, Clock, Filter, Search, Play, Instagram, Linkedin, Youtube, Twitter, Facebook } from 'lucide-react';

// Brand Colors
const colors = {
  primaryBlue: '#0047AB',
  accentOrange: '#FF6B35',
  accentGreen: '#8AEA92',
  lightBg: '#F5F5F5',
  black: '#000000'
};

const statusColors = {
  draft: { bg: '#F5F5F5', text: '#666666', border: '#CCCCCC' },
  ready: { bg: '#E6F0FF', text: colors.primaryBlue, border: '#0047AB40' },
  approved: { bg: '#E6F9E9', text: '#2D7A3F', border: '#8AEA9260' },
  scheduled: { bg: '#FFF0EB', text: colors.accentOrange, border: '#FF6B3540' },
  published: { bg: '#D4F4D7', text: '#1F6B2D', border: '#8AEA92' }
};

const platformIcons = {
  instagram: { icon: '📷', name: 'Instagram', color: '#E1306C' },
  facebook: { icon: '👤', name: 'Facebook', color: '#1877F2' },
  twitter: { icon: '𝕏', name: 'X', color: '#000000' },
  linkedin: { icon: '💼', name: 'LinkedIn', color: colors.primaryBlue },
  tiktok: { icon: '🎵', name: 'TikTok', color: '#000000' },
  youtube: { icon: '▶️', name: 'YouTube Shorts', color: '#FF0000' },
  google: { icon: '🏢', name: 'Google Business', color: colors.primaryBlue }
};

const sampleContent = [
  {
    id: 1,
    type: 'video',
    title: "5 Marketing Tips That Changed My Business",
    duration: "45s",
    thumbnail: "🎯",
    platforms: ['instagram', 'tiktok', 'youtube'],
    status: 'ready',
    createdAt: '2 hours ago',
    scheduledFor: 'Mon, Jan 20 - 9:00 AM'
  },
  {
    id: 2,
    type: 'video',
    title: "The Secret to Consistent Content Creation",
    duration: "60s",
    thumbnail: "🚀",
    platforms: ['linkedin', 'twitter', 'facebook'],
    status: 'ready',
    createdAt: '2 hours ago',
    scheduledFor: 'Mon, Jan 20 - 12:00 PM'
  },
  {
    id: 3,
    type: 'video',
    title: "Why Most Creators Fail (And How To Win)",
    duration: "38s",
    thumbnail: "💡",
    platforms: ['instagram', 'tiktok', 'linkedin'],
    status: 'ready',
    createdAt: '2 hours ago',
    scheduledFor: 'Wed, Jan 22 - 3:00 PM'
  },
  {
    id: 4,
    type: 'blog',
    title: "Building Your Personal Brand in 2025",
    wordCount: "580 words",
    thumbnail: "✍️",
    platforms: ['linkedin'],
    status: 'ready',
    createdAt: '2 hours ago',
    scheduledFor: 'Tue, Jan 21 - 10:00 AM'
  }
];

export default function MakintoshContentStudio() {
  const [activeTab, setActiveTab] = useState('content');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const ContentLibrary = () => (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: colors.black }}>Content Library</h1>
        <p className="text-gray-600">Your professionally crafted content, ready for distribution</p>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <select 
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': colors.primaryBlue } as React.CSSProperties}
              >
                <option value="all">All Content</option>
                <option value="video">Videos Only</option>
                <option value="blog">Blog Posts</option>
                <option value="ready">Ready for Review</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </div>
            <div className="flex items-center space-x-2 px-3 py-2 rounded-lg" style={{ backgroundColor: colors.lightBg }}>
              <span className="text-sm font-medium text-gray-600">Platform:</span>
              {['All', 'Instagram', 'LinkedIn', 'TikTok'].map(platform => (
                <button 
                  key={platform}
                  className="px-3 py-1 bg-white rounded-md text-xs font-medium text-gray-700 border border-gray-200 hover:border-opacity-100 transition-colors"
                  style={{ '--hover-border': colors.primaryBlue } as React.CSSProperties}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = colors.primaryBlue;
                    e.currentTarget.style.color = colors.primaryBlue;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#E5E7EB';
                    e.currentTarget.style.color = '#374151';
                  }}
                >
                  {platform}
                </button>
              ))}
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text"
              placeholder="Search content..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 w-64"
              style={{ '--tw-ring-color': colors.primaryBlue } as React.CSSProperties}
            />
          </div>
        </div>
      </div>

      {/* Content List */}
      <div className="space-y-4">
        {sampleContent.map(content => {
          const statusColor = statusColors[content.status as keyof typeof statusColors];
          return (
            <div key={content.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-all cursor-pointer overflow-hidden"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = colors.primaryBlue + '40';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#E5E7EB';
              }}
            >
              <div className="p-6">
                <div className="flex items-start space-x-6">
                  {/* Thumbnail */}
                  <div className="relative flex-shrink-0">
                    <div 
                      className="w-32 h-32 rounded-xl flex items-center justify-center text-5xl border border-gray-200"
                      style={{ 
                        background: `linear-gradient(135deg, ${colors.primaryBlue}15, ${colors.accentOrange}15)` 
                      }}
                    >
                      {content.thumbnail}
                    </div>
                    {content.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                          <Play className="w-6 h-6 ml-1" style={{ color: colors.primaryBlue }} />
                        </div>
                      </div>
                    )}
                    {content.type === 'video' && (
                      <div className="absolute bottom-2 right-2 px-2 py-1 text-white text-xs font-semibold rounded" style={{ backgroundColor: colors.black + 'CC' }}>
                        {content.duration}
                      </div>
                    )}
                  </div>

                  {/* Content Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold" style={{ color: colors.black }}>{content.title}</h3>
                          <span 
                            className="px-3 py-1 rounded-full text-xs font-semibold border"
                            style={{ 
                              backgroundColor: statusColor.bg,
                              color: statusColor.text,
                              borderColor: statusColor.border
                            }}
                          >
                            {content.status === 'ready' && '✓ Ready for Review'}
                            {content.status === 'approved' && '✓ Approved'}
                            {content.status === 'scheduled' && '📅 Scheduled'}
                          </span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                          <div className="flex items-center space-x-1.5">
                            <Sparkles className="w-4 h-4" style={{ color: colors.accentOrange }} />
                            <span className="font-semibold" style={{ color: colors.accentOrange }}>Hand-crafted by Makintosh</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4 text-gray-500" />
                            <span>Created {content.createdAt}</span>
                          </div>
                          {content.type === 'blog' && (
                            <div className="flex items-center space-x-1">
                              <FileText className="w-4 h-4 text-gray-500" />
                              <span>{content.wordCount}</span>
                            </div>
                          )}
                        </div>

                        {/* Platform Tags */}
                        <div className="flex items-center space-x-2 mb-4">
                          <span className="text-sm font-medium text-gray-700">Optimized for:</span>
                          {content.platforms.map(platformKey => {
                            const platform = platformIcons[platformKey as keyof typeof platformIcons];
                            return (
                              <div 
                                key={platformKey} 
                                className="px-3 py-1.5 text-white text-xs font-semibold rounded-lg flex items-center space-x-1 shadow-sm"
                                style={{ backgroundColor: platform.color }}
                              >
                                <span>{platform.icon}</span>
                                <span>{platform.name}</span>
                              </div>
                            );
                          })}
                        </div>

                        {/* Schedule Info */}
                        <div className="flex items-center space-x-2 text-sm">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-600">Scheduled for: <span className="font-semibold" style={{ color: colors.black }}>{content.scheduledFor}</span></span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col space-y-2 flex-shrink-0">
                    <button 
                      className="px-6 py-2.5 text-white rounded-lg font-semibold transition-all text-sm shadow-sm hover:shadow-md"
                      style={{ backgroundColor: colors.primaryBlue }}
                      onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                      onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                    >
                      View Details
                    </button>
                    <button 
                      className="px-6 py-2.5 text-gray-700 rounded-lg font-semibold transition-all text-sm border border-gray-200"
                      style={{ backgroundColor: colors.lightBg }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E5E7EB'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.lightBg}
                    >
                      Preview
                    </button>
                    <button 
                      className="px-6 py-2.5 rounded-lg font-semibold transition-all text-sm border-2"
                      style={{ 
                        backgroundColor: colors.accentGreen + '30',
                        color: colors.accentGreen,
                        borderColor: colors.accentGreen
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.accentGreen + '40'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.accentGreen + '30'}
                    >
                      ✓ Approve
                    </button>
                  </div>
                </div>
              </div>

              {/* Captions Preview Section */}
              <div className="border-t border-gray-100 px-6 py-4" style={{ backgroundColor: colors.lightBg }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-gray-700">Platform-specific captions ready</span>
                    <span 
                      className="px-2.5 py-1 text-xs font-semibold rounded border"
                      style={{ 
                        backgroundColor: colors.primaryBlue + '15',
                        color: colors.primaryBlue,
                        borderColor: colors.primaryBlue + '30'
                      }}
                    >
                      {content.platforms.length} versions
                    </span>
                  </div>
                  <button 
                    className="text-sm font-semibold transition-colors"
                    style={{ color: colors.primaryBlue }}
                    onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                    onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                  >
                    View All Captions →
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Slack Integration Notice */}
      <div 
        className="mt-8 rounded-2xl p-6 border-2"
        style={{ 
          background: `linear-gradient(135deg, ${colors.primaryBlue}08, ${colors.accentOrange}08)`,
          borderColor: colors.primaryBlue + '30'
        }}
      >
        <div className="flex items-start space-x-4">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl shadow-md"
            style={{ backgroundColor: colors.primaryBlue }}
          >
            💬
          </div>
          <div className="flex-1">
            <h4 className="font-bold mb-1" style={{ color: colors.black }}>Approve via Slack</h4>
            <p className="text-sm text-gray-700">All content is shared in your private Slack channel. Reply with "✓ Approve" or request edits directly in the conversation.</p>
          </div>
          <button 
            className="px-5 py-2.5 text-white rounded-lg text-sm font-semibold shadow-sm hover:shadow-md transition-all"
            style={{ backgroundColor: colors.primaryBlue }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
            onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
          >
            Open Slack
          </button>
        </div>
      </div>
    </div>
  );

  const CalendarView = () => (
    <div className="p-8">
      <div className="text-center py-20">
        <div 
          className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4"
          style={{ backgroundColor: colors.primaryBlue + '15' }}
        >
          <Calendar className="w-10 h-10" style={{ color: colors.primaryBlue }} />
        </div>
        <h3 className="text-xl font-semibold mb-2" style={{ color: colors.black }}>Publishing Calendar</h3>
        <p className="text-gray-600">Visual calendar showing all scheduled content across platforms</p>
      </div>
    </div>
  );

  const AnalyticsView = () => (
    <div className="p-8">
      <div className="text-center py-20">
        <div 
          className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4"
          style={{ backgroundColor: colors.accentGreen + '30' }}
        >
          <BarChart3 className="w-10 h-10" style={{ color: colors.accentGreen }} />
        </div>
        <h3 className="text-xl font-semibold mb-2" style={{ color: colors.black }}>Analytics Dashboard</h3>
        <p className="text-gray-600">Track performance metrics across all platforms</p>
      </div>
    </div>
  );

  const SettingsView = () => (
    <div className="p-8">
      <div className="text-center py-20">
        <div 
          className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4"
          style={{ backgroundColor: colors.accentOrange + '15' }}
        >
          <Settings className="w-10 h-10" style={{ color: colors.accentOrange }} />
        </div>
        <h3 className="text-xl font-semibold mb-2" style={{ color: colors.black }}>Settings & Platforms</h3>
        <p className="text-gray-600">Manage connected platforms and preferences</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.lightBg }}>
      {/* Top Navigation */}
      <div className="bg-white border-b-2 border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div 
                className="w-11 h-11 rounded-xl flex items-center justify-center shadow-md"
                style={{ background: `linear-gradient(135deg, ${colors.primaryBlue}, ${colors.primaryBlue}CC)` }}
              >
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold" style={{ color: colors.black }}>Makintosh Studio</h1>
                <p className="text-xs text-gray-600">Premium Content Creation & Distribution</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button 
                className="px-5 py-2.5 text-gray-700 rounded-xl font-semibold transition-colors text-sm border border-gray-200"
                style={{ backgroundColor: colors.lightBg }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E5E7EB'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.lightBg}
              >
                Upload New Video
              </button>
              <button 
                className="px-5 py-2.5 text-white rounded-xl font-semibold shadow-sm hover:shadow-md transition-all text-sm"
                style={{ backgroundColor: colors.accentOrange }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
              >
                + New Content
              </button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center space-x-1">
            {[
              { id: 'content', label: 'Content Library' },
              { id: 'calendar', label: 'Calendar' },
              { id: 'analytics', label: 'Analytics' },
              { id: 'settings', label: 'Settings' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="px-6 py-3 rounded-lg font-semibold text-sm transition-all"
                style={
                  activeTab === tab.id
                    ? { backgroundColor: colors.primaryBlue, color: 'white' }
                    : { color: '#6B7280' }
                }
                onMouseEnter={(e) => {
                  if (activeTab !== tab.id) {
                    e.currentTarget.style.backgroundColor = '#F3F4F6';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== tab.id) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto">
        {activeTab === 'content' && <ContentLibrary />}
        {activeTab === 'calendar' && <CalendarView />}
        {activeTab === 'analytics' && <AnalyticsView />}
        {activeTab === 'settings' && <SettingsView />}
      </div>
    </div>
  );
}