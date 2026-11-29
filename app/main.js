// main.js - Application entry point and router for KasRumah

import { loadState, saveState, defaultState, newTransactionId } from "./data.js";
import { 
  renderDashboard, 
  renderTransaksi, 
  renderAnggaran, 
  renderTabungan, 
  renderLaporan 
} from "./views.js";
import { 
  renderKalkulator, 
  renderTagihan 
} from "./views2.js";

let state = loadState();

const handlers = {
  onAddTransaction(tx) {
    tx.id = newTransactionId(state);
    state.transactions.push(tx);
    saveState(state);
    render();
  },
  onUpdateTransaction(id, updatedTx) {
    const idx = state.transactions.findIndex(t => t.id === id);
    if (idx !== -1) {
      state.transactions[idx] = { ...updatedTx, id };
      saveState(state);
      render();
    }
  },
  onDeleteTransaction(id) {
    state.transactions = state.transactions.filter(t => t.id !== id);
    saveState(state);
    render();
  },
  onUpdateBudget(category, limit) {
    if (!state.budgets) state.budgets = [];
    const b = state.budgets.find(item => item.category === category);
    if (b) {
      b.limit = limit;
    } else {
      state.budgets.push({ category, limit });
    }
    saveState(state);
    render();
  },
  onAddGoalFunds(id, amount) {
    const g = (state.goals || []).find(item => item.id === id);
    if (g) {
      g.saved = (Number(g.saved) || 0) + Number(amount);
      saveState(state);
      render();
    }
  },
  onAddGoal(goal) {
    if (!goal.id) {
      goal.id = "g-u-" + Date.now();
    }
    if (!state.goals) state.goals = [];
    state.goals.push(goal);
    saveState(state);
    render();
  },
  onDeleteGoal(id) {
    state.goals = (state.goals || []).filter(g => g.id !== id);
    saveState(state);
    render();
  },
  onToggleBill(id) {
    if (!state.bills) state.bills = [];
    const b = state.bills.find(item => item.id === id);
    if (b) {
      b.paid = !b.paid;
      saveState(state);
      render();
    }
  }
};

function render() {
  const hash = window.location.hash || "#/dashboard";
  const viewRoot = document.getElementById("view");
  if (!viewRoot) return;

  // Route matching
  let route = hash.split("?")[0];
  if (route === "" || route === "#" || route === "#/") {
    route = "#/dashboard";
  }

  viewRoot.innerHTML = "";

  switch (route) {
    case "#/dashboard":
      renderDashboard(viewRoot, state, handlers);
      break;
    case "#/transaksi":
      renderTransaksi(viewRoot, state, handlers);
      break;
    case "#/anggaran":
      renderAnggaran(viewRoot, state, handlers);
      break;
    case "#/tabungan":
      renderTabungan(viewRoot, state, handlers);
      break;
    case "#/laporan":
      renderLaporan(viewRoot, state, handlers);
      break;
    case "#/kalkulator":
      renderKalkulator(viewRoot, state, handlers);
      break;
    case "#/tagihan":
      renderTagihan(viewRoot, state, handlers);
      break;
    default:
      window.location.hash = "#/dashboard";
      renderDashboard(viewRoot, state, handlers);
      break;
  }

  // Update navigation active states
  document.querySelectorAll(".site-nav .nav-link").forEach(link => {
    const href = link.getAttribute("href");
    if (href === route) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Scroll to top on route change
  window.scrollTo(0, 0);
}

// Event listeners
window.addEventListener("hashchange", render);

document.addEventListener("DOMContentLoaded", () => {
  // Wire reset button
  const resetBtn = document.getElementById("reset-data");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (window.confirm("Reset semua data ke contoh awal November 2026?")) {
        state = defaultState();
        saveState(state);
        render();
        alert("Data berhasil direset ke contoh awal.");
      }
    });
  }

  // Initial render
  if (!window.location.hash) {
    window.location.hash = "#/dashboard";
  } else {
    render();
  }
});
