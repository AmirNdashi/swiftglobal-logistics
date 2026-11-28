/* ============================================
   SWIFTGLOBAL LOGISTICS — MONETIZATION SYSTEM
   ============================================ */

/* ---------- ADSENSE CONFIGURATION ---------- */
const ADSENSE_CONFIG = {
  clientId: 'ca-pub-XXXXXXXXXXXXXXXX', // REPLACE: Your AdSense Publisher ID (format: ca-pub-XXXXXXXXXXXXXXXX)
  enabled: true, // Set to false to disable ads temporarily
  adSlots: {
    header: 'XXXXXXXXXX', // REPLACE: Your header ad unit ID
    sidebar: 'XXXXXXXXXX', // REPLACE: Your sidebar ad unit ID
    content: 'XXXXXXXXXX', // REPLACE: Your content ad unit ID
    footer: 'XXXXXXXXXX' // REPLACE: Your footer ad unit ID
  }
};

/* ---------- AFFILIATE CONFIGURATION ---------- */
const AFFILIATE_CONFIG = {
  insurance: {
    enabled: true,
    providers: [
      {
        name: 'FreightGuard Insurance',
        url: 'https://freightguard.example.com?ref=swiftglobal', // REPLACE: Actual affiliate URL
        commission: 15, // 15% commission
        tracking: 'swiftglobal-freight'
      },
      {
        name: 'CargoCover',
        url: 'https://cargocover.example.com?ref=swiftglobal', // REPLACE: Actual affiliate URL
        commission: 12,
        tracking: 'swiftglobal-cargo'
      }
    ]
  },
  packaging: {
    enabled: true,
    providers: [
      {
        name: 'PackPro Supplies',
        url: 'https://packpro.example.com?ref=swiftglobal', // REPLACE: Actual affiliate URL
        commission: 10,
        tracking: 'swiftglobal-pack'
      }
    ]
  }
};

/* ---------- PREMIUM SERVICES CONFIGURATION ---------- */
const PREMIUM_SERVICES = {
  tracking: {
    name: 'Advanced Tracking',
    price: 29,
    features: [
      'Real-time GPS tracking',
      'SMS/email notifications',
      '30-day history',
      'Priority support'
    ]
  },
  support: {
    name: 'Dedicated Support',
    price: 99,
    features: [
      '24/7 priority support',
      'Dedicated account manager',
      'Custom solutions',
      'SLA guarantees'
    ]
  },
  api: {
    name: 'API Access',
    price: 199,
    features: [
      'Full API access',
      '10,000 requests/month',
      'Documentation',
      'Technical support'
    ]
  },
  analytics: {
    name: 'Custom Analytics',
    price: 49,
    features: [
      'Advanced reporting',
      'Custom dashboards',
      'Data export',
      'Trend analysis'
    ]
  }
};

/* ---------- LEAD SALES CONFIGURATION ---------- */
const LEAD_SALES_CONFIG = {
  enabled: true,
  hotLeadPrice: 150, // Price per hot lead
  warmLeadPrice: 75, // Price per warm lead
  buyers: [
    {
      name: 'Insurance Brokers',
      industries: ['all'],
      leadTypes: ['hot', 'warm'],
      contact: 'broker@example.com'
    },
    {
      name: 'Equipment Suppliers',
      industries: ['manufacturing', 'retail'],
      leadTypes: ['hot'],
      contact: 'equipment@example.com'
    }
  ]
};

/* ---------- ADSENSE INTEGRATION ---------- */
function initAdSense() {
  if (!ADSENSE_CONFIG.enabled) return;
  
  // Load AdSense script
  (function() {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CONFIG.clientId}`;
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);
  })();
  
  // Initialize ad slots when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAdSlots);
  } else {
    initializeAdSlots();
  }
}

function initializeAdSlots() {
  // Header Ad
  const headerAd = document.getElementById('adsense-header');
  if (headerAd && ADSENSE_CONFIG.adSlots.header) {
    headerAd.innerHTML = `
      <ins class="adsbygoogle"
           style="display:block"
           data-ad-client="${ADSENSE_CONFIG.clientId}"
           data-ad-slot="${ADSENSE_CONFIG.adSlots.header}"
           data-ad-format="horizontal"
           data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    `;
  }
  
  // Sidebar Ad
  const sidebarAd = document.getElementById('adsense-sidebar');
  if (sidebarAd && ADSENSE_CONFIG.adSlots.sidebar) {
    sidebarAd.innerHTML = `
      <ins class="adsbygoogle"
           style="display:block"
           data-ad-client="${ADSENSE_CONFIG.clientId}"
           data-ad-slot="${ADSENSE_CONFIG.adSlots.sidebar}"
           data-ad-format="vertical"
           data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    `;
  }
  
  // Content Ad
  const contentAd = document.getElementById('adsense-content');
  if (contentAd && ADSENSE_CONFIG.adSlots.content) {
    contentAd.innerHTML = `
      <ins class="adsbygoogle"
           style="display:block; text-align:center;"
           data-ad-layout="in-article"
           data-ad-format="fluid"
           data-ad-client="${ADSENSE_CONFIG.clientId}"
           data-ad-slot="${ADSENSE_CONFIG.adSlots.content}"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    `;
  }
  
  // Footer Ad
  const footerAd = document.getElementById('adsense-footer');
  if (footerAd && ADSENSE_CONFIG.adSlots.footer) {
    footerAd.innerHTML = `
      <ins class="adsbygoogle"
           style="display:block"
           data-ad-client="${ADSENSE_CONFIG.clientId}"
           data-ad-slot="${ADSENSE_CONFIG.adSlots.footer}"
           data-ad-format="horizontal"
           data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    `;
  }
}

/* ---------- AFFILIATE LINK GENERATION ---------- */
function generateAffiliateLink(provider, type = 'insurance') {
  const config = AFFILIATE_CONFIG[type];
  if (!config || !config.enabled) return '#';
  
  const providerConfig = config.providers.find(p => p.name === provider);
  if (!providerConfig) return '#';
  
  return providerConfig.url;
}

function addAffiliateTracking(url, trackingData) {
  const separator = url.includes('?') ? '&' : '?';
  const trackingParams = new URLSearchParams(trackingData).toString();
  return `${url}${separator}${trackingParams}`;
}

/* ---------- INSURANCE QUOTE ENHANCEMENT ---------- */
function showInsuranceQuoteModal(shipmentData) {
  const modal = document.getElementById('insuranceQuoteModal');
  if (!modal) {
    createInsuranceQuoteModal();
  }
  
  // Populate modal with shipment data
  const modalContent = document.getElementById('insuranceQuoteContent');
  if (modalContent) {
    modalContent.innerHTML = generateInsuranceQuoteForm(shipmentData);
  }
  
  document.getElementById('insuranceQuoteModal').style.display = 'flex';
}

function generateInsuranceQuoteForm(shipmentData) {
  const insuranceProviders = AFFILIATE_CONFIG.insurance.providers;
  
  return `
    <div class="insurance-quote-container">
      <h3>Protect Your Shipment with Insurance</h3>
      <p class="insurance-subtitle">Get competitive rates from trusted providers</p>
      
      <div class="shipment-summary">
        <div class="summary-item">
          <span class="label">Route:</span>
          <span class="value">${shipmentData.origin || 'Not specified'} → ${shipmentData.destination || 'Not specified'}</span>
        </div>
        <div class="summary-item">
          <span class="label">Cargo Value:</span>
          <span class="value">${shipmentData.value || 'Not specified'}</span>
        </div>
        <div class="summary-item">
          <span class="label">Cargo Type:</span>
          <span class="value">${shipmentData.cargoType || 'General cargo'}</span>
        </div>
      </div>
      
      <div class="insurance-providers">
        ${insuranceProviders.map(provider => `
          <div class="insurance-provider-card">
            <div class="provider-header">
              <h4>${provider.name}</h4>
              <span class="commission-badge">${provider.commission}% coverage</span>
            </div>
            <p class="provider-description">Comprehensive cargo insurance with competitive rates and quick claims processing.</p>
            <button class="btn btn-primary" onclick="getInsuranceQuote('${provider.name}', ${JSON.stringify(shipmentData).replace(/"/g, '&quot;')})">
              Get Free Quote <i class="fa fa-arrow-right"></i>
            </button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function createInsuranceQuoteModal() {
  const modalHTML = `
    <div id="insuranceQuoteModal" class="insurance-quote-modal" style="display:none;">
      <div class="insurance-quote-modal-content">
        <div class="modal-header">
          <h3>Cargo Insurance</h3>
          <button class="modal-close" onclick="closeInsuranceQuoteModal()">
            <i class="fa fa-times"></i>
          </button>
        </div>
        <div id="insuranceQuoteContent"></div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function closeInsuranceQuoteModal() {
  const modal = document.getElementById('insuranceQuoteModal');
  if (modal) modal.style.display = 'none';
}

function getInsuranceQuote(provider, shipmentData) {
  const providerConfig = AFFILIATE_CONFIG.insurance.providers.find(p => p.name === provider);
  if (!providerConfig) return;
  
  // Add tracking and redirect
  const trackingUrl = addAffiliateTracking(providerConfig.url, {
    ref: 'swiftglobal',
    shipment_value: shipmentData.value,
    cargo_type: shipmentData.cargoType,
    tracking_id: providerConfig.tracking
  });
  
  window.open(trackingUrl, '_blank');
}

/* ---------- PREMIUM SERVICES ---------- */
function showPremiumServicesModal() {
  const modal = document.getElementById('premiumServicesModal');
  if (!modal) {
    createPremiumServicesModal();
  }
  
  document.getElementById('premiumServicesModal').style.display = 'flex';
}

function createPremiumServicesModal() {
  const servicesHTML = Object.entries(PREMIUM_SERVICES).map(([key, service]) => `
    <div class="premium-service-card">
      <div class="service-header">
        <h4>${service.name}</h4>
        <div class="service-price">$${service.price}<span>/month</span></div>
      </div>
      <ul class="service-features">
        ${service.features.map(feature => `<li><i class="fa fa-check"></i> ${feature}</li>`).join('')}
      </ul>
      <button class="btn btn-primary" onclick="subscribeToService('${key}')">
        Subscribe Now
      </button>
    </div>
  `).join('');
  
  const modalHTML = `
    <div id="premiumServicesModal" class="premium-services-modal" style="display:none;">
      <div class="premium-services-modal-content">
        <div class="modal-header">
          <h3>Premium Services</h3>
          <button class="modal-close" onclick="closePremiumServicesModal()">
            <i class="fa fa-times"></i>
          </button>
        </div>
        <div class="premium-services-grid">
          ${servicesHTML}
        </div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function closePremiumServicesModal() {
  const modal = document.getElementById('premiumServicesModal');
  if (modal) modal.style.display = 'none';
}

/* ---------- PAYMENT MODAL ---------- */
function showPaymentModal(serviceKey, service) {
  const modal = document.getElementById('paymentModal');
  if (!modal) {
    createPaymentModal();
  }
  
  // Populate modal with service details
  const modalContent = document.getElementById('paymentModalContent');
  if (modalContent) {
    modalContent.innerHTML = generatePaymentForm(serviceKey, service);
  }
  
  document.getElementById('paymentModal').style.display = 'flex';
}

function createPaymentModal() {
  const modalHTML = `
    <div id="paymentModal" class="payment-modal" style="display:none;">
      <div class="payment-modal-content">
        <div class="modal-header">
          <h3>Complete Your Subscription</h3>
          <button class="modal-close" onclick="closePaymentModal()">
            <i class="fa fa-times"></i>
          </button>
        </div>
        <div id="paymentModalContent"></div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function generatePaymentForm(serviceKey, service) {
  return `
    <div class="payment-container">
      <div class="order-summary">
        <h4>Order Summary</h4>
        <div class="summary-row">
          <span class="label">${service.name}</span>
          <span class="price">$${service.price}/month</span>
        </div>
        <div class="summary-row total">
          <span class="label">Total</span>
          <span class="price">$${service.price}</span>
        </div>
      </div>
      
      <form id="paymentForm" onsubmit="processPayment(event, '${serviceKey}')">
        <div class="form-group">
          <label for="fullName">Full Name *</label>
          <input type="text" id="fullName" name="fullName" required placeholder="John Doe">
        </div>
        
        <div class="form-group">
          <label for="email">Email Address *</label>
          <input type="email" id="email" name="email" required placeholder="john@example.com">
        </div>
        
        <div class="form-group">
          <label for="cardNumber">Card Number *</label>
          <input type="text" id="cardNumber" name="cardNumber" required placeholder="1234 5678 9012 3456" maxlength="19">
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label for="expiry">Expiry Date *</label>
            <input type="text" id="expiry" name="expiry" required placeholder="MM/YY" maxlength="5">
          </div>
          <div class="form-group">
            <label for="cvv">CVV *</label>
            <input type="text" id="cvv" name="cvv" required placeholder="123" maxlength="4">
          </div>
        </div>
        
        <div class="form-group">
          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
            <input type="checkbox" id="autoRenew" name="autoRenew" checked>
            <span>Auto-renew monthly</span>
          </label>
        </div>
        
        <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;">
          <i class="fa fa-lock"></i> Pay $${service.price}
        </button>
        
        <p class="payment-security">
          <i class="fa fa-shield-halved"></i> Your payment information is secure and encrypted
        </p>
      </form>
    </div>
  `;
}

function closePaymentModal() {
  const modal = document.getElementById('paymentModal');
  if (modal) modal.style.display = 'none';
}

function processPayment(event, serviceKey) {
  event.preventDefault();
  
  const formData = {
    fullName: document.getElementById('fullName').value,
    email: document.getElementById('email').value,
    cardNumber: document.getElementById('cardNumber').value,
    expiry: document.getElementById('expiry').value,
    cvv: document.getElementById('cvv').value,
    autoRenew: document.getElementById('autoRenew').checked,
    serviceKey: serviceKey
  };
  
  // Basic validation
  if (!formData.fullName || !formData.email || !formData.cardNumber || !formData.expiry || !formData.cvv) {
    alert('Please fill in all required fields');
    return;
  }
  
  // Simulate payment processing
  const submitBtn = event.target.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Processing...';
  
  setTimeout(() => {
    // Payment success simulation
    alert(`Payment successful! You are now subscribed to ${PREMIUM_SERVICES[serviceKey].name}`);
    closePaymentModal();
    
    // Track the conversion
    trackPremiumServiceView(serviceKey + '_purchased');
    
    // Reset form
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fa fa-lock"></i> Pay $' + PREMIUM_SERVICES[serviceKey].price;
  }, 2000);
}

function subscribeToService(serviceKey) {
  const service = PREMIUM_SERVICES[serviceKey];
  if (!service) return;
  
  // Show payment modal instead of alert
  showPaymentModal(serviceKey, service);
}

/* ---------- LEAD SALES ---------- */
function exportHotLeadsForSale() {
  // This would integrate with the super admin lead export functionality
  // and add lead sales metadata
  console.log('Exporting hot leads for sale...');
  // Implementation would connect to the super admin lead export
}

function getLeadPricing(leadQuality) {
  switch(leadQuality.toLowerCase()) {
    case 'hot': return LEAD_SALES_CONFIG.hotLeadPrice;
    case 'warm': return LEAD_SALES_CONFIG.warmLeadPrice;
    default: return 0;
  }
}

/* ---------- REVENUE TRACKING ---------- */
function trackAffiliateClick(provider, type) {
  // Send tracking data to analytics
  console.log(`Affiliate click tracked: ${provider} (${type})`);
  
  // Store in localStorage for basic tracking
  const trackingData = JSON.parse(localStorage.getItem('affiliate_tracking') || '{}');
  const key = `${type}_${provider}`;
  trackingData[key] = (trackingData[key] || 0) + 1;
  localStorage.setItem('affiliate_tracking', JSON.stringify(trackingData));
}

function trackPremiumServiceView(serviceKey) {
  console.log(`Premium service viewed: ${serviceKey}`);
  
  const trackingData = JSON.parse(localStorage.getItem('premium_tracking') || '{}');
  trackingData[serviceKey] = (trackingData[serviceKey] || 0) + 1;
  localStorage.setItem('premium_tracking', JSON.stringify(trackingData));
}

/* ---------- INITIALIZE ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize AdSense
  initAdSense();
  
  // Add premium quote button enhancement
  const premiumQuoteCheckbox = document.getElementById('premiumQuote');
  if (premiumQuoteCheckbox) {
    premiumQuoteCheckbox.addEventListener('change', function() {
      if (this.checked) {
        // Show premium upsell modal or additional options
        showPremiumServicesInfo();
      }
    });
  }
});

function showPremiumServicesInfo() {
  const infoDiv = document.getElementById('premiumQuoteInfo');
  if (!infoDiv) {
    createPremiumQuoteInfo();
  }
  document.getElementById('premiumQuoteInfo').style.display = 'block';
}

function createPremiumQuoteInfo() {
  const infoHTML = `
    <div id="premiumQuoteInfo" class="premium-quote-info" style="display:none;">
      <div class="premium-info-header">
        <i class="fa fa-crown"></i>
        <span>Premium Quote Benefits</span>
      </div>
      <ul class="premium-info-features">
        <li><i class="fa fa-bolt"></i> Response within 12 hours</li>
        <li><i class="fa fa-user-tie"></i> Dedicated account manager</li>
        <li><i class="fa fa-chart-line"></i> Detailed cost analysis</li>
        <li><i class="fa fa-shield-halved"></i> Priority support</li>
      </ul>
    </div>
  `;
  
  const premiumCheckbox = document.getElementById('premiumQuote');
  if (premiumCheckbox && premiumCheckbox.parentElement) {
    premiumCheckbox.parentElement.insertAdjacentHTML('afterend', infoHTML);
  }
}

/* ---------- CONTACT FORM INSURANCE INTEGRATION ---------- */
function toggleInsuranceQuote(checkbox) {
  const section = document.getElementById('insuranceQuoteSection');
  if (section) {
    section.style.display = checkbox.checked ? 'block' : 'none';
  }
}

function showInsuranceOptions() {
  // Get form data for insurance quote
  const formData = {
    origin: document.getElementById('origin')?.value || 'Not specified',
    destination: document.getElementById('destination')?.value || 'Not specified',
    cargoType: document.getElementById('cargoType')?.value || 'General cargo',
    value: document.getElementById('cargoValue')?.value || 'Not specified'
  };
  
  // Show insurance quote modal
  showInsuranceQuoteModal(formData);
}

/* ---------- EXPORT FUNCTIONS ---------- */
window.initAdSense = initAdSense;
window.generateAffiliateLink = generateAffiliateLink;
window.showInsuranceQuoteModal = showInsuranceQuoteModal;
window.closeInsuranceQuoteModal = closeInsuranceQuoteModal;
window.getInsuranceQuote = getInsuranceQuote;
window.showPremiumServicesModal = showPremiumServicesModal;
window.closePremiumServicesModal = closePremiumServicesModal;
window.subscribeToService = subscribeToService;
window.trackAffiliateClick = trackAffiliateClick;
window.trackPremiumServiceView = trackPremiumServiceView;
window.toggleInsuranceQuote = toggleInsuranceQuote;
window.showInsuranceOptions = showInsuranceOptions;
window.showPaymentModal = showPaymentModal;
window.closePaymentModal = closePaymentModal;
window.processPayment = processPayment;
