const RATE = 1500 // fixed rate: 1 US dollar = 1,500 RWF

export const formatRWF = (usd) => `${Math.round(usd * RATE).toLocaleString()} RWF`