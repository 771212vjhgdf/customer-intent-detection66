
import { useState } from 'react'
import {
  LayoutDashboard,
  MessageSquare,
  Upload,
  Users,
  History,
  ChartNoAxesCombined,
  Bell,
  Settings,
  Search,
  Menu,
  ChevronRight,
  BrainCircuit,
  ArrowUpRight,
  MessageCircle,
  Target,
  Clock,
} from 'lucide-react'

const navigation = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Intent Predictor', icon: MessageSquare },
  { name: 'Bulk Analysis', icon: Upload },
  { name: 'Interested Leads', icon: Users },
  { name: 'Message History', icon: History },
  { name: 'Analytics', icon: ChartNoAxesCombined },
  { name: 'Notifications', icon: Bell },
  { name: 'Settings', icon: Settings },
]

const stats = [
  { label: 'Messages Analyzed', value: '0', icon: MessageCircle },
  { label: 'Interested Leads', value: '0', icon: Target },
  { label: 'Follow-ups Needed', value: '0', icon: Clock },
  { label: 'Total Predictions', value: '0', icon: BrainCircuit },
]

const pageDescriptions = {
  'Intent Predictor': 'Analyze individual customer messages and predict their intent.',
  'Bulk Analysis': 'Upload Excel or CSV files to analyze multiple messages.',
  'Interested Leads': 'Review customers identified as potential leads.',
  'Message History': 'Review your previously analyzed messages.',
  'Analytics': 'Explore customer intent patterns and performance.',
  'Notifications': 'Manage important updates and follow-up reminders.',
  'Settings': 'Manage your application preferences.',
}

function Overview({ navigate }) {
  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm text-[#8B7962]">Your workspace</p>
        <h2 className="mt-1 text-2xl font-bold text-[#241E16]">
          Overview
        </h2>
        <p className="mt-2 text-sm text-[#8B7962]">
          Monitor customer intent and manage your outreach activity.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#EAE1D3] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#8B7962]">
                  {stat.label}
                </span>
                <div className="rounded-xl bg-[#FBF0D9] p-2">
                  <Icon size={19} className="text-[#B87916]" />
                </div>
              </div>
              <p className="mt-5 text-3xl font-bold text-[#241E16]">
                {stat.value}
              </p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-2xl border border-[#EAE1D3] bg-white p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-[#241E16]">
                Intent Distribution
              </h3>
              <p className="mt-1 text-sm text-[#8B7962]">
                Overview of predicted customer intents
              </p>
            </div>
            <ChartNoAxesCombined className="text-[#B87916]" />
          </div>

          <div className="flex min-h-48 flex-col items-center justify-center text-center">
            <BrainCircuit size={35} className="text-[#D5B77D]" />
            <p className="mt-3 font-medium text-[#403321]">
              No prediction data yet
            </p>
            <p className="mt-1 text-sm text-[#9B8B77]">
              Your analytics will appear here after messages are analyzed.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#EAE1D3] bg-white p-6">
          <h3 className="font-semibold text-[#241E16]">
            Quick Actions
          </h3>
          <p className="mt-1 text-sm text-[#8B7962]">
            Get started with your workspace.
          </p>

          <div className="mt-6 space-y-3">
            <QuickAction
              title="Analyze a message"
              description="Predict customer intent"
              onClick={() => navigate('Intent Predictor')}
            />
            <QuickAction
              title="Bulk analysis"
              description="Upload an Excel or CSV file"
              onClick={() => navigate('Bulk Analysis')}
            />
            <QuickAction
              title="View interested leads"
              description="Explore potential customers"
              onClick={() => navigate('Interested Leads')}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function QuickAction({ title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-xl border border-[#EAE1D3] p-4 text-left transition hover:border-[#D9A441] hover:bg-[#FCF9F1]"
    >
      <div>
        <p className="text-sm font-semibold text-[#403321]">{title}</p>
        <p className="mt-1 text-xs text-[#8B7962]">{description}</p>
      </div>
      <ArrowUpRight size={18} className="text-[#B87916]" />
    </button>
  )
}

function IntentPredictor() {
  const [message, setMessage] = useState('')

  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm text-[#8B7962]">Customer Intelligence</p>
        <h2 className="mt-1 text-2xl font-bold text-[#241E16]">
          Intent Predictor
        </h2>
        <p className="mt-2 text-sm text-[#8B7962]">
          Analyze individual customer messages using machine learning.
        </p>
      </div>

      <div className="rounded-2xl border border-[#EAE1D3] bg-white p-6">
        <h3 className="font-semibold text-[#241E16]">
          Customer Message
        </h3>
        <p className="mt-1 text-sm text-[#8B7962]">
          Enter the message you want to analyze.
        </p>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Example: I am interested in your services. Could you share more details about your pricing?"
          className="mt-5 min-h-48 w-full resize-y rounded-xl border border-[#EAE1D3] bg-[#FCF9F1] p-4 text-sm text-[#241E16] outline-none transition focus:border-[#B87916] focus:ring-2 focus:ring-[#B87916]/20"
        />

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-[#8B7962]">
            {message.length} characters
          </span>
          <button
            onClick={() => setMessage('')}
            className="text-xs font-medium text-[#A16A19] hover:underline"
          >
            Clear message
          </button>
        </div>

        <button
          disabled={!message.trim()}
          onClick={() =>
            alert(
              'The ML prediction engine will be connected in a later development step. No prediction has been generated yet.'
            )
          }
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#B87916] px-5 py-3 font-semibold text-white transition hover:bg-[#95600F] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
        >
          <BrainCircuit size={19} />
          Analyze Message
        </button>
      </div>

      <div className="rounded-2xl border border-[#EAE1D3] bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#FBF0D9] p-3 text-[#B87916]">
            <BrainCircuit size={23} />
          </div>
          <div>
            <h3 className="font-semibold text-[#241E16]">
              Prediction Results
            </h3>
            <p className="text-xs text-[#8B7962]">
              Machine learning output
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-dashed border-[#D9CBB7] bg-[#FCF9F1] p-8 text-center">
          <BrainCircuit size={34} className="mx-auto text-[#C5A36A]" />
          <p className="mt-3 font-semibold text-[#403321]">
            Awaiting analysis
          </p>
          <p className="mt-2 text-sm text-[#8B7962]">
            Your prediction, confidence score, priority and suggested
            follow-up will appear here once the ML backend is connected.
          </p>
        </div>
      </div>
    </div>
  )
}

function PlaceholderPage({ activePage }) {
  const item = navigation.find((entry) => entry.name === activePage)
  const Icon = item?.icon || BrainCircuit

  return (
    <div className="rounded-2xl border border-[#EAE1D3] bg-white p-8">
      <div className="mb-4 inline-flex rounded-xl bg-[#FBF0D9] p-3 text-[#B87916]">
        <Icon size={25} />
      </div>
      <h2 className="text-2xl font-bold">{activePage}</h2>
      <p className="mt-2 text-sm text-[#8B7962]">
        {pageDescriptions[activePage]}
      </p>
      <p className="mt-6 rounded-xl bg-[#FCF9F1] p-4 text-sm text-[#8B7962]">
        This section will be implemented in the next development stages.
      </p>
    </div>
  )
}

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigate = (page) => {
    setActivePage(page)
    setSidebarOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-[#FCF9F1] text-[#241E16]">
      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-[#403321] bg-[#241E16] text-white transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <div className="rounded-xl bg-[#E5A126] p-2">
            <BrainCircuit size={23} className="text-[#241E16]" />
          </div>
          <div>
            <h1 className="font-bold tracking-wide">Intent Detection</h1>
            <p className="text-xs text-[#C9B99F]">
              Customer Intelligence
            </p>
          </div>
        </div>

        <div className="px-4 pt-7">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-[#A99A83]">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const active = activePage === item.name

              return (
                <button
                  key={item.name}
                  onClick={() => navigate(item.name)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                    active
                      ? 'bg-[#E5A126] font-semibold text-[#241E16]'
                      : 'text-[#D0C4B2] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                  {active && (
                    <ChevronRight size={16} className="ml-auto" />
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <div className="rounded-xl bg-white/5 p-4">
            <p className="text-sm font-medium">ML Project</p>
            <p className="mt-1 text-xs text-[#C9B99F]">
              Customer Intent Detection System
            </p>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 lg:ml-64">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-[#EAE1D3] bg-[#FCF9F1]/95 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-[#F2E9DA] lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>
            <div>
              <p className="text-sm font-semibold">{activePage}</p>
              <p className="text-xs text-[#8B7962]">
                Customer Intent Detection
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              aria-label="Search"
              className="rounded-xl border border-[#EAE1D3] bg-white p-2.5 text-[#6F5C43]"
            >
              <Search size={19} />
            </button>
            <button
              aria-label="Notifications"
              onClick={() => navigate('Notifications')}
              className="rounded-xl border border-[#EAE1D3] bg-white p-2.5 text-[#6F5C43]"
            >
              <Bell size={19} />
            </button>
            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-[#E5A126] font-bold text-[#241E16] sm:flex">
              H
            </div>
          </div>
        </header>

        <section className="p-5 sm:p-8">
          {activePage === 'Overview' ? (
            <Overview navigate={navigate} />
          ) : activePage === 'Intent Predictor' ? (
            <IntentPredictor />
          ) : (
            <PlaceholderPage activePage={activePage} />
          )}
        </section>
      </main>
    </div>
  )
}

export default App
