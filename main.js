/**
 * FinanceHub 2026 - Main JavaScript
 * Shared functionality across all tools
 */

// Ad Refresh System
class AdRefreshSystem {
  constructor() {
    this.loadingOverlay = document.getElementById('loadingOverlay');
    this.adContainer = document.getElementById('adContainer');
    this.loadingDuration = 5000; // 5 seconds
  }

  show(callback) {
    if (this.loadingOverlay) {
      this.loadingOverlay.classList.add('active');
      
      // Refresh ad (simulate)
      this.refreshAd();
      
      setTimeout(() => {
        this.hide();
        if (callback && typeof callback === 'function') {
          callback();
        }
      }, this.loadingDuration);
    }
  }

  hide() {
    if (this.loadingOverlay) {
      this.loadingOverlay.classList.remove('active');
    }
  }

  refreshAd() {
    // Simulate ad refresh - in production, this would refresh Google AdSense or similar
    console.log('Ad refreshed at:', new Date().toISOString());
  }
}

// Format currency
function formatCurrency(value, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}

// Format number with commas
function formatNumber(value, decimals = 0) {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}

// Format percentage
function formatPercent(value, decimals = 2) {
  return value.toFixed(decimals) + '%';
}

// Parse input value (remove commas and currency symbols)
function parseInput(value) {
  if (!value) return 0;
  return parseFloat(value.toString().replace(/[^0-9.-]/g, '')) || 0;
}

// Debounce function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Mobile menu toggle
function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
    
    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  
  // Initialize Ad System
  window.adSystem = new AdRefreshSystem();
});

// Chart.js defaults for dark theme
if (typeof Chart !== 'undefined') {
  Chart.defaults.color = '#94a3b8';
  Chart.defaults.borderColor = 'rgba(148, 163, 184, 0.1)';
  Chart.defaults.font.family = "'Inter', sans-serif";
  
  Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(15, 23, 42, 0.95)';
  Chart.defaults.plugins.tooltip.titleColor = '#f8fafc';
  Chart.defaults.plugins.tooltip.bodyColor = '#94a3b8';
  Chart.defaults.plugins.tooltip.borderColor = 'rgba(16, 185, 129, 0.3)';
  Chart.defaults.plugins.tooltip.borderWidth = 1;
  Chart.defaults.plugins.tooltip.padding = 12;
  Chart.defaults.plugins.tooltip.cornerRadius = 8;
}

// Export functions for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    AdRefreshSystem,
    formatCurrency,
    formatNumber,
    formatPercent,
    parseInput,
    debounce
  };
}
