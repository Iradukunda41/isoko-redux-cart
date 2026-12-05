const RATE = 1500 // fixed demo rate: 1 USD = 1,500 RWF

export const formatRWF = (usd) => `${Math.round(usd * RATE).toLocaleString()} RWF`