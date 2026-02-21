// ============================================================
// RI-EAT ADMIN DASHBOARD — SCRIPT
// ============================================================

const ADMIN_PASSWORD = 'rieat2024'; // Change this to your desired password

// ── Retrieve the Apps Script URL from localStorage (set via the Config modal)
let APPS_SCRIPT_URL = localStorage.getItem('rieat_apps_script_url') || '';

const POLL_INTERVAL_MS = 15000; // 15 seconds
let allOrders = [];
let filteredOrders = [];
let currentFilter = 'all';
let searchQuery = '';
let pollTimer = null;
let knownOrderIds = new Set();
let isFirstLoad = true;

// ── Status overrides (localStorage) ──────────────────────────────────────────
// Stored as: { 'RI-XXXXX': 'Seen', 'RI-YYYYY': 'Fulfilled', ... }
let statusOverrides = {};
try {
    statusOverrides = JSON.parse(localStorage.getItem('rieat_status_overrides') || '{}');
} catch (_) { statusOverrides = {}; }

function saveStatusOverrides() {
    localStorage.setItem('rieat_status_overrides', JSON.stringify(statusOverrides));
}

// Returns the effective status for an order (override takes priority over sheet)
function getEffectiveStatus(order) {
    const id = order['Order ID'];
    return (id && statusOverrides[id]) ? statusOverrides[id] : (order['Status'] || 'New');
}
// ─────────────────────────────────────────────────────────────────────────────

// ─── DOM References ───────────────────────────────────────────────────────────
const loginScreen = document.getElementById('loginScreen');
const adminApp = document.getElementById('adminApp');
const loginInput = document.getElementById('loginPassword');
const loginBtn = document.getElementById('loginBtn');
const loginError = document.getElementById('loginError');

const ordersTableBody = document.getElementById('ordersTableBody');
const lastUpdatedEl = document.getElementById('lastUpdated');
const newOrderBadge = document.getElementById('newOrderBadge');
const statsTotal = document.getElementById('statsTotal');
const statsRevenue = document.getElementById('statsRevenue');
const statsNew = document.getElementById('statsNew');
const statsFulfilled = document.getElementById('statsFulfilled');

const adminToast = document.getElementById('adminToast');
const toastText = document.getElementById('toastText');
const toastSubtext = document.getElementById('toastSubtext');

const configModal = document.getElementById('configModal');
const configUrlInput = document.getElementById('configUrl');

const setupBanner = document.getElementById('setupBanner');
const searchInput = document.getElementById('searchInput');

// ─── LOGIN ────────────────────────────────────────────────────────────────────
function attemptLogin() {
    if (loginInput.value === ADMIN_PASSWORD) {
        loginScreen.style.display = 'none';
        adminApp.classList.add('visible');
        init();
    } else {
        loginError.classList.add('show');
        loginInput.value = '';
        loginInput.focus();
        setTimeout(() => loginError.classList.remove('show'), 2500);
    }
}

loginBtn.addEventListener('click', attemptLogin);
loginInput.addEventListener('keydown', e => { if (e.key === 'Enter') attemptLogin(); });

// ─── INIT ─────────────────────────────────────────────────────────────────────
function init() {
    if (!APPS_SCRIPT_URL) {
        setupBanner.style.display = 'flex';
        renderEmptyState('no-url');
        return;
    }
    setupBanner.style.display = 'none';
    fetchOrders();
    pollTimer = setInterval(fetchOrders, POLL_INTERVAL_MS);
}

// ─── FETCH ORDERS ─────────────────────────────────────────────────────────────
async function fetchOrders() {
    if (!APPS_SCRIPT_URL) return;

    try {
        const res = await fetch(APPS_SCRIPT_URL, { method: 'GET', cache: 'no-store' });
        const json = await res.json();
        const orders = (json.orders || []).reverse(); // newest first

        // Detect new orders (after first load)
        if (!isFirstLoad) {
            const newOnes = orders.filter(o => o['Order ID'] && !knownOrderIds.has(o['Order ID']));
            if (newOnes.length > 0) {
                newOrderBadge.textContent = `${newOnes.length} new`;
                newOrderBadge.classList.add('show');
                showToast('🛒 New Order!', `${newOnes[0]['Customer Name'] || 'A customer'} just placed an order`);
            }
        }

        // Update known set
        orders.forEach(o => { if (o['Order ID']) knownOrderIds.add(o['Order ID']); });
        isFirstLoad = false;

        allOrders = orders;
        updateStats();
        applyFilters();
        lastUpdatedEl.textContent = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    } catch (err) {
        console.warn('[Ri-eat Admin] Fetch failed:', err.message);
        if (isFirstLoad) renderEmptyState('error');
    }
}

// ─── STATS ────────────────────────────────────────────────────────────────────
function updateStats() {
    // Filter out blank/ghost rows (no customer name AND no total AND no items)
    const realOrders = allOrders.filter(o =>
        (o['Customer Name'] && o['Customer Name'].toString().trim()) ||
        (o['Total (₹)'] && parseInt(o['Total (₹)']) > 0) ||
        (o['Items'] && o['Items'].toString().trim())
    );

    statsTotal.textContent = realOrders.length;

    const revenue = realOrders.reduce((sum, o) => sum + (parseInt(o['Total (₹)']) || 0), 0);
    statsRevenue.textContent = '₹' + revenue.toLocaleString('en-IN');

    const newCount = realOrders.filter(o => getEffectiveStatus(o) === 'New').length;
    statsNew.textContent = newCount;

    const fulfilledCount = realOrders.filter(o => getEffectiveStatus(o) === 'Fulfilled').length;
    statsFulfilled.textContent = fulfilledCount;
}

// ─── FILTER + SEARCH ─────────────────────────────────────────────────────────
function applyFilters() {
    // Only show real orders (skip ghost/blank rows with no customer, items, or total)
    let result = allOrders.filter(o =>
        (o['Customer Name'] && o['Customer Name'].toString().trim()) ||
        (o['Total (₹)'] && parseInt(o['Total (₹)']) > 0) ||
        (o['Items'] && o['Items'].toString().trim())
    );

    if (currentFilter !== 'all') {
        result = result.filter(o => getEffectiveStatus(o).toLowerCase() === currentFilter);
    }

    if (searchQuery) {
        const q = searchQuery.toLowerCase();
        result = result.filter(o =>
            (o['Customer Name'] || '').toLowerCase().includes(q) ||
            (o['Phone'] || '').includes(q) ||
            (o['Order ID'] || '').toLowerCase().includes(q)
        );
    }

    filteredOrders = result;
    renderTable();
}

// ─── RENDER TABLE ─────────────────────────────────────────────────────────────
function renderTable() {
    if (filteredOrders.length === 0) {
        renderEmptyState(APPS_SCRIPT_URL ? 'no-orders' : 'no-url');
        return;
    }

    ordersTableBody.innerHTML = filteredOrders.map(order => {
        const status = getEffectiveStatus(order);  // uses localStorage override if set
        const statusClass = `status-${status.toLowerCase()}`;
        const statusIcon = { New: 'fiber_new', Seen: 'visibility', Fulfilled: 'check_circle', Cancelled: 'cancel' }[status] || 'help';

        const timestamp = order['Timestamp'] ? new Date(order['Timestamp']).toLocaleString('en-IN', {
            day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
        }) : '—';

        const itemsText = (order['Items'] || '—');
        const orderId = order['Order ID'] || '—';
        const total = order['Total (₹)'] ? '₹' + parseInt(order['Total (₹)']).toLocaleString('en-IN') : '₹0';

        // Highlight rows that are "New"
        const rowClass = status === 'New' ? 'is-new' : '';

        return `
        <tr class="${rowClass}" data-order-id="${orderId}">
            <td class="td-order-id">${orderId}</td>
            <td class="td-time">${timestamp}</td>
            <td class="td-name">${escHtml(order['Customer Name'] || '—')}</td>
            <td class="td-phone">${escHtml(order['Phone'] || '—')}</td>
            <td style="white-space:normal;max-width:180px;font-size:0.78rem;color:#aaa;">${escHtml(order['Address'] || '—')}</td>
            <td class="td-items">${escHtml(itemsText)}</td>
            <td class="td-total">${total}</td>
            <td>
                <button class="status-badge ${statusClass}" onclick="cycleStatus('${orderId}', '${status}')">
                    <span class="material-symbols-outlined">${statusIcon}</span>
                    ${status}
                </button>
            </td>
        </tr>`;
    }).join('');
}

function renderEmptyState(type) {
    const messages = {
        'no-url': { icon: 'link_off', h: 'Not Connected', p: 'Configure your Google Apps Script URL using the Settings button.' },
        'no-orders': { icon: 'inbox', h: 'No Orders Yet', p: 'Orders will appear here as customers place them.' },
        'error': { icon: 'cloud_off', h: 'Connection Failed', p: 'Could not reach the backend. Check your URL in Settings.' },
    };
    const m = messages[type] || messages['no-orders'];
    ordersTableBody.innerHTML = `
        <tr><td colspan="8">
          <div class="empty-state">
            <span class="material-symbols-outlined">${m.icon}</span>
            <h3>${m.h}</h3>
            <p>${m.p}</p>
          </div>
        </td></tr>`;
}

// ─── STATUS CYCLING ───────────────────────────────────────────────────────────
const STATUS_CYCLE = ['New', 'Seen', 'Fulfilled', 'Cancelled'];

function cycleStatus(orderId, currentStatus) {
    const idx = STATUS_CYCLE.indexOf(currentStatus);
    const nextStatus = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];

    // Save override to localStorage — survives page reloads and polling cycles
    // NO backend POST is made here — the old Apps Script would create blank rows
    statusOverrides[orderId] = nextStatus;
    saveStatusOverrides();

    // Update local display immediately (optimistic UI)
    updateStats();
    applyFilters();
}

// ─── FILTERS & SEARCH ─────────────────────────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        newOrderBadge.classList.remove('show');
        applyFilters();
    });
});

searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value.trim();
    applyFilters();
});

// ─── REFRESH BUTTON ───────────────────────────────────────────────────────────
document.getElementById('refreshBtn').addEventListener('click', () => {
    newOrderBadge.classList.remove('show');
    fetchOrders();
});

// ─── EXPORT CSV ───────────────────────────────────────────────────────────────
document.getElementById('exportBtn').addEventListener('click', () => {
    if (allOrders.length === 0) { showToast('No data to export', ''); return; }

    const headers = ['Order ID', 'Timestamp', 'Customer Name', 'Phone', 'Address', 'Items', 'Total (₹)', 'Status'];
    const rows = allOrders.map(o => headers.map(h => `"${(o[h] || '').toString().replace(/"/g, '""')}"`).join(','));
    const csv = [headers.join(','), ...rows].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Ri-eat-Orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Export ready!', `${allOrders.length} orders downloaded`);
});

// ─── LOGOUT ───────────────────────────────────────────────────────────────────
document.getElementById('logoutBtn').addEventListener('click', () => {
    clearInterval(pollTimer);
    adminApp.classList.remove('visible');
    loginScreen.style.display = 'flex';
    loginInput.value = '';
    allOrders = [];
    isFirstLoad = true;
});

// ─── SETUP BANNER DISMISS ─────────────────────────────────────────────────────
document.getElementById('dismissBanner').addEventListener('click', () => {
    setupBanner.style.display = 'none';
});

// ─── SETTINGS MODAL ───────────────────────────────────────────────────────────
document.getElementById('settingsBtn').addEventListener('click', () => {
    configUrlInput.value = APPS_SCRIPT_URL;
    configModal.classList.add('show');
});

document.getElementById('configCancel').addEventListener('click', () => {
    configModal.classList.remove('show');
});

document.getElementById('configSave').addEventListener('click', () => {
    const url = configUrlInput.value.trim();
    APPS_SCRIPT_URL = url;
    localStorage.setItem('rieat_apps_script_url', url);
    configModal.classList.remove('show');

    // Restart polling
    clearInterval(pollTimer);
    isFirstLoad = true;
    knownOrderIds.clear();
    allOrders = [];
    init();
    showToast('Settings saved!', 'Fetching orders now...');
});

// ─── TOAST HELPER ─────────────────────────────────────────────────────────────
let toastTimeout = null;
function showToast(text, subtext) {
    toastText.textContent = text;
    toastSubtext.textContent = subtext;
    adminToast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => adminToast.classList.remove('show'), 4000);
}

// ─── UTIL ─────────────────────────────────────────────────────────────────────
function escHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
