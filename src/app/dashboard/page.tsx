import { Panel } from '@/lib/components';
import { FiTrendingUp, FiSettings, FiRefreshCw } from 'react-icons/fi';
import { FaBitcoin, FaRobot } from 'react-icons/fa';

const Dashboard = () => {
  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '1.5rem',
      padding: '1rem',
      maxWidth: '1400px',
      margin: '0 auto'
    }}>
      {/* Panel Trading simple */}
      <Panel title="Performance" icon={FiTrendingUp} variant="trading">
        <div style={{ height: '200px' }}>
          {/* Contenu du graphique */}
          <p style={{ color: '#94a3b8' }}>Données de performance...</p>
        </div>
      </Panel>

      {/* Panel Crypto avec actions */}
      <Panel 
        title="Portfolio Crypto" 
        icon={FaBitcoin}
        variant="crypto"
        actions={
          <button style={{ 
            background: 'none', 
            border: 'none', 
            color: '#e2e8f0',
            cursor: 'pointer'
          }}>
            <FiRefreshCw />
          </button>
        }
        glowEffect
      >
        <div style={{ height: '200px' }}>
          {/* Contenu du portfolio */}
          <p style={{ color: '#94a3b8' }}>Répartition des actifs...</p>
        </div>
      </Panel>

      {/* Panel AI avec footer */}
      <Panel 
        title="Analyse IA" 
        icon={FaRobot}
        variant="ai"
        gridEffect
        footer={
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            color: '#94a3b8',
            fontSize: '0.875rem'
          }}>
            <span>Dernière analyse: 2 min</span>
            <button style={{ 
              background: 'none', 
              border: 'none', 
              color: '#60a5fa',
              cursor: 'pointer'
            }}>
              <FiSettings size={16} />
            </button>
          </div>
        }
      >
        <div style={{ height: '200px' }}>
          {/* Contenu de l'analyse IA */}
          <p style={{ color: '#94a3b8' }}>Recommandations de trading...</p>
        </div>
      </Panel>

      {/* Panel Trading simple */}
      <Panel title="Performance" icon={FiTrendingUp} variant="trading">
        <div style={{ height: '200px' }}>
          {/* Contenu du graphique */}
          <p style={{ color: '#94a3b8' }}>Données de performance...</p>
        </div>
      </Panel>
    </div>
  );
};

export default Dashboard;