
import React, { useCallback, useEffect, useState, useContext } from 'react'
import axiosInstance from '../../axiosInstance'
import { useNavigate } from 'react-router-dom'
import Button from '../Button'
import { AuthContext } from '../../AuthProvider'

// DEMONSTRATION DATA — replace with your Django API responses.
const marketData = [
  { name: 'S&P 500', symbol: 'SPX', price: '6,827.41', change: '+1.24%', positive: true },
  { name: 'NASDAQ', symbol: 'IXIC', price: '23,145.62', change: '+0.86%', positive: true },
  { name: 'DOW JONES', symbol: 'DJI', price: '47,892.15', change: '-0.32%', positive: false },
  { name: 'NIFTY 50', symbol: 'NIFTY', price: '26,105.30', change: '+0.54%', positive: true },
]

const watchlist = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: '$278.62', change: '+2.45%', positive: true, signal: 'BUY' },
  { symbol: 'NVDA', name: 'NVIDIA Corporation', price: '$184.31', change: '+3.82%', positive: true, signal: 'STRONG BUY' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: '$425.18', change: '-1.26%', positive: false, signal: 'SELL' },
  { symbol: 'MSFT', name: 'Microsoft Corporation', price: '$518.42', change: '+0.91%', positive: true, signal: 'BUY' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: '$231.76', change: '+1.17%', positive: true, signal: 'HOLD' },
]

const predictions = [
  { symbol: 'NVDA', name: 'NVIDIA Corporation', prediction: 'Bullish', confidence: 94, movement: '+5.8%', positive: true },
  { symbol: 'AAPL', name: 'Apple Inc.', prediction: 'Bullish', confidence: 89, movement: '+3.2%', positive: true },
  { symbol: 'TSLA', name: 'Tesla Inc.', prediction: 'Bearish', confidence: 82, movement: '-2.4%', positive: false },
]

const activities = [
  { title: 'New prediction generated', detail: 'NVDA — Strong bullish signal', time: '10 minutes ago', color: 'bg-green-500' },
  { title: 'Watchlist updated', detail: 'AAPL added to your watchlist', time: '1 hour ago', color: 'bg-blue-500' },
  { title: 'Market analysis completed', detail: 'Technology sector analysis', time: '3 hours ago', color: 'bg-purple-500' },
]

const navigation = [
  { label: 'Overview', icon: '▦' },
  { label: 'Market Analysis', icon: '◫' },
  { label: 'Stock Predictions', icon: '⌁' },
  { label: 'Watchlist', icon: '☆' },
  { label: 'Portfolio', icon: '◷' },
]

const ranges = ['1D', '1W', '1M', '3M', '6M', '1Y', 'ALL']

const chartValues = [
  35, 39, 34, 44, 41, 48, 43, 53, 49, 57,
  52, 61, 56, 65, 59, 68, 64, 75, 70, 78,
  72, 82, 77, 87, 80, 91, 86, 96, 90, 100
]

function Dashboard() {
    const [activeNav, setActiveNav] = useState('Overview')
    const [activeRange, setActiveRange] = useState('1M')
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [apiStatus, setApiStatus] = useState('checking')
    const [loading, setLoading] = useState(false)
    const [apiError, setApiError] = useState('')
    const { isLoggedIn, setIsLoggedIn, user, setUser, loadingUser } = useContext(AuthContext)
    const navigate = useNavigate();


    const handleLogout = () => {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        setUser(null)
        setIsLoggedIn(false)
        console.log("Logout Successful.");
        navigate('/login', { replace: true })
    }

  const fetchProtectedData = useCallback(async () => {
    try {
      setLoading(true)
      setApiError('')

      const response = await axiosInstance.get('/protected_view/')

      console.log('Protected API response:', response.data)
      setApiStatus('connected')
    } catch (error) {
      console.error('Error fetching protected data:', error)

      setApiStatus('error')
      setApiError(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        'Unable to connect to the server.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProtectedData()
  }, [fetchProtectedData])

  const closeMobileMenu = () => setMobileMenuOpen(false)

  console.log('Loading User:', loadingUser)
  console.log('Logged In:', isLoggedIn)
  console.log('User:', user)
  
  // Loading condition comes here
    if (loadingUser) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center text-green-400">
                Loading your dashboard...
            </div>
        )
    }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900
        border-r border-slate-800 flex flex-col
        transform transition-transform duration-300
        lg:translate-x-0
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>

        <div className="h-20 px-6 flex items-center border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center text-slate-950 font-black text-xl">
              S
            </div>
            <div>
              <h1 className="font-bold text-white tracking-tight">
                Stock Prediction
              </h1>
              <p className="text-xs text-green-400 tracking-widest">
                PORTAL
              </p>
            </div>
          </div>
        </div>

        <div className="px-4 py-6 flex-1">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest px-3 mb-4">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  setActiveNav(item.label)
                  closeMobileMenu()
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl
                  text-sm font-medium transition
                  ${activeNav === item.label
                    ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                `}
              >
                <span className="text-lg w-5 text-center">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest px-3 mt-10 mb-4">
            Preferences
          </p>

          <button
            onClick={() => setActiveNav('Settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
              activeNav === 'Settings'
                ? 'bg-green-500/10 text-green-400'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="text-lg w-5 text-center">⚙</span>
            Settings
          </button>
        </div>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800/70 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
            {isLoggedIn && (
              <Button text="Logout" className="login-button login-button:hover" onClick={handleLogout}/>
            )}
            </div>
          </div>
        </div>
        
      </aside>

      {/* Main content */}
      <div className="lg:ml-64 min-h-screen flex flex-col">

        {/* Top navigation */}
        <header className="h-20 bg-slate-900/80 border-b border-slate-800 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30 backdrop-blur-lg">

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-slate-300 text-2xl"
              aria-label="Open navigation"
            >
              ☰
            </button>

            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {activeNav}
              </h2>
              <p className="hidden sm:block text-xs text-slate-500">
                Your financial market overview
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden md:flex items-center gap-2 text-xs">
              <span className={`w-2 h-2 rounded-full ${
                apiStatus === 'connected' ? 'bg-green-400' :
                apiStatus === 'error' ? 'bg-red-400' : 'bg-yellow-400'
              }`} />
              <span className="text-slate-400">
                {apiStatus === 'connected' ? 'API Connected' :
                 apiStatus === 'error' ? 'API Disconnected' : 'Connecting...'}
              </span>
            </div>

            <button
              onClick={fetchProtectedData}
              disabled={loading}
              className="text-sm text-slate-300 hover:text-green-400 transition disabled:opacity-50"
            >
              {loading ? 'Refreshing...' : '↻ Refresh'}
            </button>

            <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center text-green-400 font-bold">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8 flex-1">

          {/* Welcome */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                {isLoggedIn && (
                    <p>Welcome, {user?.username}!</p>
                )}
              </h1>
              <p className="text-sm text-slate-400 mt-2">
                Here's what's happening in the market today.
              </p>
            </div>

            <div className="text-xs text-slate-500 bg-slate-900 border border-slate-800 rounded-lg px-4 py-3">
              <span className="text-green-400 font-semibold">● Demo mode</span>
              {' '}— Sample market figures
            </div>
          </div>

          {/* API error */}
          {apiError && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm">
              Could not load protected API data: {apiError}
            </div>
          )}

          {/* Market statistics */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Market Overview</h3>
              <span className="text-xs text-slate-500">Sample data</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {marketData.map((market) => (
                <div
                  key={market.symbol}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition"
                >
                  <p className="text-xs text-slate-500 font-semibold tracking-wider">
                    {market.name}
                  </p>

                  <div className="flex items-end justify-between mt-4">
                    <div>
                      <h4 className="text-xl font-bold text-white">
                        {market.price}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        {market.symbol}
                      </p>
                    </div>

                    <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${
                      market.positive
                        ? 'bg-green-500/10 text-green-400'
                        : 'bg-red-500/10 text-red-400'
                    }`}>
                      {market.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Chart and prediction summary */}
          <section className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

            {/* Chart */}
            <div className="xl:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-white">Market Performance</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Illustrative market trend
                  </p>
                </div>

                <div className="flex gap-1 bg-slate-800 p-1 rounded-lg">
                  {ranges.map((range) => (
                    <button
                      key={range}
                      onClick={() => setActiveRange(range)}
                      className={`px-2 sm:px-3 py-1.5 rounded-md text-xs font-medium transition ${
                        activeRange === range
                          ? 'bg-green-500 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <div className="flex items-center gap-3">
                  <h2 className="text-3xl font-bold text-white">$6,827.41</h2>
                  <span className="text-sm text-green-400 font-semibold">
                    +1.24%
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Illustrative index value
                </p>
              </div>

              <div className="mt-6 w-full h-52">
                <svg
                  viewBox="0 0 700 180"
                  preserveAspectRatio="none"
                  className="w-full h-full overflow-visible"
                >
                  <defs>
                    <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#22c55e" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {[30, 70, 110, 150].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="700"
                      y2={y}
                      stroke="#334155"
                      strokeDasharray="4 6"
                    />
                  ))}

                  <polygon
                    points={`0,180 ${chartValues.map((v, i) =>
                      `${i * (700 / (chartValues.length - 1))},${180 - v * 1.5}`
                    ).join(' ')} 700,180`}
                    fill="url(#chartFill)"
                  />

                  <polyline
                    points={chartValues.map((v, i) =>
                      `${i * (700 / (chartValues.length - 1))},${180 - v * 1.5}`
                    ).join(' ')}
                    fill="none"
                    stroke="#22c55e"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>

              <div className="flex justify-between text-xs text-slate-500 mt-4">
                <span>Start</span>
                <span>Mid-period</span>
                <span>End</span>
              </div>
            </div>

            {/* Prediction card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white">AI Insights</h3>
                <span className="text-xs bg-green-500/10 text-green-400 px-2 py-1 rounded-md">
                  DEMO
                </span>
              </div>

              <div className="mt-7 text-center">
                <div className="w-20 h-20 rounded-full border-4 border-green-500/30 border-t-green-400 mx-auto flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">87%</span>
                </div>

                <h4 className="font-bold text-white mt-4">
                  Market Sentiment
                </h4>
                <p className="text-sm text-green-400 mt-1">
                  Bullish sentiment
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Bullish signals</span>
                  <span className="text-green-400 font-semibold">68%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-[68%] bg-green-500 rounded-full" />
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Bearish signals</span>
                  <span className="text-red-400 font-semibold">32%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-[32%] bg-red-500 rounded-full" />
                </div>
              </div>

              <p className="text-xs text-slate-500 mt-6 leading-relaxed">
                Illustrative sentiment indicators. Not investment advice or
                a verified forecast.
              </p>
            </div>
          </section>

          {/* Watchlist */}
          <section className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

            <div className="xl:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="p-5 sm:p-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white">My Watchlist</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Stocks you are monitoring
                  </p>
                </div>
                <button className="text-sm text-green-400 hover:text-green-300">
                  View all →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                  <thead className="bg-slate-800/60 text-xs text-slate-500 uppercase">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Stock</th>
                      <th className="px-5 py-3 font-semibold">Price</th>
                      <th className="px-5 py-3 font-semibold">Change</th>
                      <th className="px-5 py-3 font-semibold">Signal</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-800">
                    {watchlist.map((stock) => (
                      <tr key={stock.symbol} className="hover:bg-slate-800/40 transition">
                        <td className="px-5 py-4">
                          <div className="font-bold text-white text-sm">
                            {stock.symbol}
                          </div>
                          <div className="text-xs text-slate-500 mt-1">
                            {stock.name}
                          </div>
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-200">
                          {stock.price}
                        </td>

                        <td className={`px-5 py-4 text-sm font-semibold ${
                          stock.positive ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {stock.change}
                        </td>

                        <td className="px-5 py-4">
                          <span className={`text-xs font-semibold px-2 py-1 rounded-md ${
                            stock.signal.includes('BUY')
                              ? 'bg-green-500/10 text-green-400'
                              : stock.signal === 'SELL'
                                ? 'bg-red-500/10 text-red-400'
                                : 'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {stock.signal}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent activity */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6">
              <h3 className="font-bold text-white">Recent Activity</h3>
              <p className="text-xs text-slate-500 mt-1 mb-6">
                Your latest platform activities
              </p>

              <div className="space-y-6">
                {activities.map((activity, index) => (
                  <div key={index} className="flex gap-3">
                    <div className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${activity.color}`} />
                    <div>
                      <h4 className="text-sm text-white font-medium">
                        {activity.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">
                        {activity.detail}
                      </p>
                      <p className="text-xs text-slate-600 mt-2">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Predictions table */}
          <section className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden mb-8">
            <div className="p-5 sm:p-6">
              <h3 className="font-bold text-white">Latest Stock Predictions</h3>
              <p className="text-xs text-slate-500 mt-1">
                Illustrative AI-generated prediction examples
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left whitespace-nowrap">
                <thead className="bg-slate-800/60 text-xs text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3">Stock</th>
                    <th className="px-5 py-3">Prediction</th>
                    <th className="px-5 py-3">Confidence</th>
                    <th className="px-5 py-3">Expected movement</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-800">
                  {predictions.map((item) => (
                    <tr key={item.symbol} className="hover:bg-slate-800/40">
                      <td className="px-5 py-4">
                        <span className="text-sm font-bold text-white">
                          {item.symbol}
                        </span>
                        <p className="text-xs text-slate-500 mt-1">
                          {item.name}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className={`text-xs font-semibold ${
                          item.positive ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {item.prediction}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-green-500 rounded-full"
                              style={{ width: `${item.confidence}%` }}
                            />
                          </div>
                          <span className="text-xs text-slate-300">
                            {item.confidence}%
                          </span>
                        </div>
                      </td>

                      <td className={`px-5 py-4 text-sm font-semibold ${
                        item.positive ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {item.movement}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Disclaimer */}
          <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
            <p className="text-xs text-slate-500 leading-relaxed">
              <strong className="text-slate-400">Disclaimer:</strong> All
              market figures, charts, sentiment indicators and predictions
              currently displayed are demonstration data. They do not
              represent live market information or guaranteed investment
              outcomes. Always conduct independent research before making
              investment decisions.
            </p>
          </div>

        </main>

        <footer className="px-6 py-5 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-500">
            © 2026 - Nexops Technologies. All rights reserved.
          </p>
        </footer>

      </div>
    </div>
  )
}

export default Dashboard
