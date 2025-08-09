export type SplToken = {
  id: number;
  symbol: string; // ex: "SOL"
  name: string; // ex: "Solana"
  description?: string; // optionnel
  decimal: number; // ex: 9
  mint: string; // 44 caractères (adresse mint Solana)
};

export interface TokenPair {
  id: number;
  symbol: string;
  description?: string;

  base_token_id: number;
  base_symbol: string;
  base_name: string;
  base_decimal: number;

  quote_token_id: number;
  quote_symbol: string;
  quote_name: string;
  quote_decimal: number;
}

export type Indicator = {
  id: number;
  name: string;
  description?: string | null;
};

export type Strategy = {
  id: number;
  name: string;
  description?: string | null;
  script?: string | null;
  user_id: number;
  is_public: boolean;
};

export type IndicatorConfig = {
  id: number;
  name: string,
  indicator_id: number;
  strategy_id: number;
  timeframe: string; // par exemple "1m", "5m", "1h"
  period: number;
  parameters: string; // tu peux affiner ce type selon les paramètres utilisés
};

export type BacktestConfig = {
  id?: number; // Optionnel si non encore inséré
  pair_id: number;
  strategy_id: number;
  user_id: number;
  position_size: number;
  timeframe: string; // ex: '1m', '5m', '1h'
  capital: number;
  start_date: string; // Format ISO 8601, ex: "2025-08-07T12:00:00Z"
  end_date: string;
};


export type ModuleTypeMap = {
  tokens: SplToken;
  "token-pairs": TokenPair;
  "backtest-parameters": BacktestConfig;
  timeframes: string[];
  indicators: Indicator;
  strategies: Strategy
};
