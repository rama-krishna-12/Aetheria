import { CurrencyInfo, CurrencyKey } from '../types';

export const CURRENCIES: Record<CurrencyKey, CurrencyInfo> = {
  USD: { code: 'USD', symbol: '$', rateToUSD: 1.0 },
  EUR: { code: 'EUR', symbol: '€', rateToUSD: 0.92 },
  GBP: { code: 'GBP', symbol: '£', rateToUSD: 0.78 },
  AED: { code: 'AED', symbol: 'AED ', rateToUSD: 3.67 },
  JPY: { code: 'JPY', symbol: '¥', rateToUSD: 155.0 },
};

export function formatCurrency(amountInUSD: number, currencyKey: CurrencyKey = 'USD'): string {
  const currency = CURRENCIES[currencyKey] || CURRENCIES.USD;
  const converted = amountInUSD * currency.rateToUSD;

  if (currencyKey === 'JPY') {
    return `${currency.symbol}${Math.round(converted).toLocaleString('en-US')}`;
  }

  return `${currency.symbol}${converted.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
