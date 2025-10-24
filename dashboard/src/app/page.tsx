'use client'

import { useEffect, useState } from 'react'
import { MetricsCard } from '@/components/metrics-card'
import { ConversationList } from '@/components/conversation-list'
import { OrdersTable } from '@/components/orders-table'
import { ConversationsChart, RevenueChart, SentimentChart, PopularItemsChart } from '@/components/analytics-chart'
import { apiClient, Conversation, Order, Metrics, DailySummary } from '@/lib/api'
import { 
  MessageSquare, 
  ShoppingCart, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  Users,
  Activity,
  AlertCircle
} from 'lucide-react'

export default function Dashboard() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [dailyData, setDailyData] = useState<DailySummary[]>([])
  const [popularItems, setPopularItems] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)
        setError(null)

        // Fetch all data in parallel
        const [
          conversationsData,
          ordersData,
          metricsData,
          dailyData,
          popularItemsData
        ] = await Promise.all([
          apiClient.getConversations(10),
          apiClient.getOrders(10),
          apiClient.getMetricsSummary(),
          apiClient.getDailyMetrics(7),
          apiClient.getPopularItems(5)
        ])

        setConversations(conversationsData.conversations || [])
        setOrders(ordersData.orders || [])
        setMetrics(metricsData)
        setDailyData(dailyData.daily_summaries || [])
        setPopularItems(popularItemsData.popular_items || [])
      } catch (err) {
        console.error('Error fetching dashboard data:', err)
        setError('Failed to load dashboard data. Please check if the API server is running.')
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()

    // Refresh data every 30 seconds
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [])

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Connection Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <p className="text-sm text-gray-500">
            Make sure the API server is running on http://localhost:8000
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Drive-Thru Analytics</h1>
          <p className="text-gray-600 mt-2">
            Real-time insights into your McDonald's drive-thru performance
          </p>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricsCard
            title="Total Conversations"
            value={metrics?.total_conversations || 0}
            description="All-time conversations"
            icon={MessageSquare}
            trend={metrics ? { value: 12, isPositive: true } : undefined}
          />
          <MetricsCard
            title="Successful Orders"
            value={metrics?.successful_orders || 0}
            description={`${metrics ? ((metrics.successful_orders / metrics.total_conversations) * 100).toFixed(1) : 0}% success rate`}
            icon={ShoppingCart}
            trend={metrics ? { value: 8, isPositive: true } : undefined}
          />
          <MetricsCard
            title="Total Revenue"
            value={`$${metrics?.total_revenue?.toFixed(2) || '0.00'}`}
            description="All-time revenue"
            icon={DollarSign}
            trend={metrics ? { value: 15, isPositive: true } : undefined}
          />
          <MetricsCard
            title="Avg Duration"
            value={`${Math.round(metrics?.average_duration || 0)}s`}
            description="Average conversation time"
            icon={Clock}
            trend={metrics ? { value: -5, isPositive: true } : undefined}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ConversationsChart data={dailyData} />
          <RevenueChart data={dailyData} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <SentimentChart data={dailyData} />
          <PopularItemsChart data={popularItems} />
        </div>

        {/* Recent Data */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ConversationList conversations={conversations} isLoading={isLoading} />
          <OrdersTable orders={orders} isLoading={isLoading} />
        </div>
      </div>
    </div>
  )
}