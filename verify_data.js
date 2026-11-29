import { SEED_STATE, totalIncome, totalExpense, spentByGroup, billsSummary } from './app/data.js';

const state = SEED_STATE;
const income = totalIncome(state);
const expense = totalExpense(state);
const balance = income - expense;
const groupSpent = spentByGroup(state);
const bills = billsSummary(state);

console.log(`transaction count: ${state.transactions.length}`);
console.log(`totalIncome: ${income}`);
console.log(`totalExpense: ${expense}`);
console.log(`balance: ${balance}`);
console.log(`spentByGroup Kebutuhan: ${groupSpent.Kebutuhan}`);
console.log(`spentByGroup Keinginan: ${groupSpent.Keinginan}`);
console.log(`billsSummary: total ${bills.total}, paid ${bills.paid}, unpaid ${bills.unpaid}`);
