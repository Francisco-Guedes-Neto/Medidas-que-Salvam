import React, { useState } from 'react'
import { User, BarChart3, Settings } from 'lucide-react'
import { Doughnut, Bar } from 'react-chartjs-2'
import { Chart, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend, Title } from 'chart.js'
Chart.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend, Title)

const Header = ({ onSettings }) => (
  <header className="w-full bg-white shadow sticky top-0 z-20">
    <div className="container mx-auto max-w-4xl flex items-center justify-between p-4">
      <a href="/" title="Medidas que Salvam - Home" className="flex items-center space-x-3">
        <img src="/logo.png" alt="Logo Medidas que Salvam" className="h-12 w-auto" />
        <span className="text-xl font-bold text-slate-800">Medidas que Salvam</span>
      </a>
      <button onClick={onSettings} className="p-2 rounded-full hover:bg-slate-100 transition">
        <Settings className="w-6 h-6 text-slate-700" />
      </button>
    </div>
  </header>
)

const NavButton = ({ active, onClick, icon: Icon, children }) => (
  <button onClick={onClick} className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition ${active ? 'bg-blue-600 text-white' : 'bg-gray-100 text-slate-700'}`}>
    <Icon className="w-5 h-5" /> {children}
  </button>
)

const BeneficiaryProfile = ({ onSaved }) => {
  const [nome, setNome] = useState('')
  return (
    <div className="bg-white rounded-2xl p-6 shadow">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Avaliação Rápida</h2>
      <div className="space-y-4">
        <input value={nome} onChange={(e)=>setNome(e.target.value)} placeholder="Nome" className="w-full p-3 border rounded-lg" />
        <button onClick={()=>{ onSaved && onSaved(); alert('Simulado: avaliação salva localmente.') }} className="px-4 py-2 bg-green-600 text-white rounded-lg">Salvar Avaliação (simulação)</button>
      </div>
    </div>
  )
}

const StatisticsDashboard = ({ evaluations=[] }) => {
  const rcEstData = {
    labels: ['Baixo Risco','Risco Indicado','Risco Aumentado'],
    datasets: [{ data: [5,3,2], backgroundColor:['#16a34a','#eab308','#dc2626'] }]
  }
  const atividadeData = {
    labels: ['Sedentário','Levemente Ativo','Ativo','Muito Ativo'],
    datasets: [{ data: [2,4,6,1], backgroundColor:'#2563eb' }]
  }
  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-3">Distribuição RCEst</h3>
        <Doughnut data={rcEstData} />
      </div>
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-3">Atividade Física</h3>
        <Bar data={atividadeData} options={{ plugins:{ legend:{ display:false }}, scales:{ y:{ beginAtZero:true } }}} />
      </div>
    </div>
  )
}

const SettingsPanel = () => (
  <div className="bg-white rounded-2xl p-6 shadow">
    <h2 className="text-2xl font-bold text-blue-700 mb-4">Configurações</h2>
    <ul className="list-disc pl-5 text-slate-700">
      <li>Gerenciar usuários</li>
      <li>Ver resultados</li>
      <li>Exportar dados</li>
    </ul>
  </div>
)

export default function App(){
  const [tab, setTab] = useState('profile')
  const [showSettings, setShowSettings] = useState(false)
  return (
    <div className="min-h-screen bg-slate-50">
      <Header onSettings={() => setShowSettings(s => !s)} />
      <main className="container mx-auto max-w-4xl p-4">
        <div className="flex gap-3 mb-6">
          <NavButton active={tab==='profile'} onClick={()=>setTab('profile')} icon={User}>Avaliação</NavButton>
          <NavButton active={tab==='stats'} onClick={()=>setTab('stats')} icon={BarChart3}>Estatísticas</NavButton>
        </div>

        {showSettings && <SettingsPanel />}

        {tab === 'profile' && <BeneficiaryProfile onSaved={()=>{ /* placeholder */ }} />}
        {tab === 'stats' && <StatisticsDashboard />}
      </main>
      <footer className="text-center text-sm text-slate-500 p-6">© Medidas que Salvam</footer>
    </div>
  )
}