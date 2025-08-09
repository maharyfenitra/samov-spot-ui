'use client'
import { Table, ColumnDefinition } from '@/lib/components'
import { FaArrowUp, FaArrowDown, FaRobot, FaChartLine } from 'react-icons/fa'
import { useEffect, useState } from 'react'

interface CryptoAsset {
  id: string
  name: string
  symbol: string
  price: number
  change24h: number
  volume: number
  type: 'crypto' | 'ai' | 'trading'
}

export const useData = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [assets, setAssets] = useState<CryptoAsset[]>([])
  const [columns, setColumns] = useState<ColumnDefinition<CryptoAsset>[]>([])

  useEffect(() => {
    // Simuler un chargement asynchrone
    const loadData = async () => {
      // Données statiques (remplacer par un appel API si nécessaire)
      const loadedAssets: CryptoAsset[] = [
        {
          id: '1',
          name: 'Bitcoin',
          symbol: 'BTC',
          price: 42356.78,
          change24h: 2.34,
          volume: 2456789345,
          type: 'crypto'
        },
        {
          id: '2',
          name: 'AI Trading Bot',
          symbol: 'AIBOT',
          price: 156.23,
          change24h: -1.56,
          volume: 123456789,
          type: 'ai'
        },
        {
          id: '3',
          name: 'Ethereum',
          symbol: 'ETH',
          price: 2345.67,
          change24h: 5.67,
          volume: 1234567890,
          type: 'crypto'
        }
      ]

      const loadedColumns: ColumnDefinition<CryptoAsset>[] = [
        {
          key: 'name',
          header: 'Actif',
          render: (asset) => (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {asset.type === 'ai' ? <FaRobot /> : <FaChartLine />}
              <span>
                {asset.name} <span style={{ color: '#94a3b8' }}>{asset.symbol}</span>
              </span>
            </div>
          )
        },
        {
          key: 'price',
          header: 'Prix',
          align: 'right',
          render: (asset) => `$${formatNumber(asset.price, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
        },
        {
          key: 'change24h',
          header: '24h %',
          align: 'right',
          render: (asset) => (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.25rem' }}>
              {asset.change24h >= 0 ? <FaArrowUp color="#10b981" /> : <FaArrowDown color="#ef4444" />}
              <span style={{ color: asset.change24h >= 0 ? '#10b981' : '#ef4444' }}>
                {Math.abs(asset.change24h)}%
              </span>
            </div>
          )
        },
        {
          key: 'volume',
          header: 'Volume 24h',
          align: 'right',
          render: (asset) => `$${formatNumber(asset.volume / 1000000, { maximumFractionDigits: 2 })}M`
        }
      ]

      setAssets(loadedAssets)
      setColumns(loadedColumns)
      setIsLoading(false)
    }

    loadData()
  }, [])

  // Fonction pour formater les nombres de manière cohérente
  const formatNumber = (value: number, options?: Intl.NumberFormatOptions) => {
    return new Intl.NumberFormat('en-EN', {
      style: 'decimal',
      ...options
    }).format(value)
  }

  return { columns, assets, isLoading }
}

