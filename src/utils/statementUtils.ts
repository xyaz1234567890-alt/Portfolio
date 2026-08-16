import { StatementData } from '../data/statementData';

/**
 * Parses numeric currency strings like "1,200.00" or "37,367.00" to float.
 */
export function parseAmount(val?: string): number {
  if (!val) return 0;
  const clean = val.replace(/,/g, '').trim();
  const num = parseFloat(clean);
  return isNaN(num) ? 0 : num;
}

/**
 * Formats a float number into Indian / Standard currency style with 2 decimals, e.g. 17,941.70
 */
export function formatAmount(num: number): string {
  return num.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

/**
 * Recalculates all running balances across all pages starting from the opening balance.
 */
export function recalculateAllBalances(data: StatementData): StatementData {
  const openingNum = parseAmount(data.openingBalance);
  let currentBalance = openingNum;

  const newPages = data.pages.map((page) => {
    const newTransactions = page.transactions.map((tx) => {
      const withdrawal = parseAmount(tx.withdrawals);
      const deposit = parseAmount(tx.deposits);
      
      currentBalance = currentBalance - withdrawal + deposit;
      
      return {
        ...tx,
        balance: formatAmount(currentBalance)
      };
    });

    return {
      ...page,
      transactions: newTransactions
    };
  });

  return {
    ...data,
    closingBalance: formatAmount(currentBalance),
    pages: newPages
  };
}
