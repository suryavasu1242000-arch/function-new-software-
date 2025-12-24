// Database Mapping for Dropdowns
const locationData = {
    "Ariyalur": ["Ariyalur Town", "Sendurai", "Udayarpalayam"],
    "Chengalpattu": ["Chengalpattu", "Tindivanam", "Vandalur"],
    "Chennai": ["Central Chennai", "North Chennai", "South Chennai", "East Chennai", "West Chennai"],
    "Coimbatore": ["Coimbatore City", "Pollachi", "Mettupalayam"],
    "Cuddalore": ["Cuddalore Town", "Villupuram", "Chidambaram"],
    "Dharmapuri": ["Dharmapuri", "Krishnagiri", "Palacode"],
    "Dindigul": ["Dindigul", "Natham", "Odiyalur"],
    "Erode": ["Erode", "Bhavani", "Nambiyur"],
    "Kallakurichi": ["Kallakurichi", "Cheyur", "Tirukovilur"],
    "Kanchipuram": ["Kanchipuram", "Walajapet", "Sriperumbudur"],
    "Kanyakumari": ["Nagercoil", "Kanyakumari", "Padmanabhapuram"],
    "Karur": ["Karur", "Kulithalai", "Manmangalam"],
    "Krishnagiri": ["Krishnagiri", "Hosur", "Denkanikottai"],
    "Madurai": ["Madurai City", "Tirumangalam", "Usilampatti"],
    "Mayiladuthurai": ["Mayiladuthurai", "Karaikal", "Tiruturaipundi"],
    "Nagapattinam": ["Nagapattinam", "Vedaranyam", "Tirupathiripuliyur"],
    "Namakkal": ["Namakkal", "Paramakudi", "Komarapalayam"],
    "Nilgiris": ["Ooty", "Coonoor", "Udagamandalam"],
    "Perambalur": ["Perambalur", "Vaiyavur", "Kunnam"],
    "Pudukkottai": ["Pudukkottai", "Karambakudi", "Aranthangi"],
    "Ramanathapuram": ["Ramanathapuram", "Pamban", "Mandapam"],
    "Ranipet": ["Ranipet", "Chittoor", "Gudiyatham"],
    "Salem": ["Salem City", "Attur", "Yercaud"],
    "Sivaganga": ["Sivaganga", "Manamadurai", "Ilayangudi"],
    "Tenkasi": ["Tenkasi", "Alangulam", "Sankarankovil"],
    "Thanjavur": ["Thanjavur", "Pattukkottai", "Orathanadu"],
    "Theni": ["Theni", "Andipatti", "Cumbum"],
    "Thoothukudi": ["Thoothukudi", "Tirunelveli", "Nagercoil"],
    "Tiruchirappalli": ["Trichy City", "Lalgudi", "Srirangam", "VEMBANUAR", "MANAPPARAI"],
    "Tirunelveli": ["Tirunelveli", "Nagercoil", "Ambasamudram"],
    "Tirupathur": ["Tirupathur", "Vaniyambadi", "Ambur"],
    "Tiruppur": ["Tiruppur", "Avinashi", "Udumalaipettai"],
    "Tiruvallur": ["Tiruvallur", "Tiruttani", "Poonamallee"],
    "Tiruvannamalai": ["Tiruvannamalai", "Wandiwash", "Polur"],
    "Tiruvarur": ["Tiruvarur", "Mannargudi", "Vradhapuram"],
    "Vellore": ["Vellore", "Katpadi", "Ranipet"],
    "Viluppuram": ["Viluppuram", "Tiruvannamalai", "Kanchipuram"],
    "Virudhunagar": ["Virudhunagar", "Aruppukottai", "Raipettai"]
};

let bills = JSON.parse(localStorage.getItem('pos_bills_v2')) || [];

// Initialize Page
updateBillNo();

// Add event listener to district dropdown
document.getElementById('district').addEventListener('change', updatePlaces);

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId + 'Page').classList.add('active');
    if (pageId === 'report') renderTable(bills);
    // If navigating to QR page, refresh QR view (amount shown or hidden based on flag)
    if (pageId === 'qr') updateQrPageView();
}

// controls whether QR page displays the amount (true) or hides it (false)
let showAmountOnQrPage = true;

function updateQrPageView() {
    // ensure QR image is loaded
    loadMerchantQr();
    const amountSpan = document.getElementById('qrPageAmount');
    if (amountSpan) {
        if (showAmountOnQrPage) {
            amountSpan.parentElement.style.display = 'block';
        } else {
            amountSpan.parentElement.style.display = 'none';
        }
    }
}

// Update Place Options based on District
function updatePlaces() {
    const dist = document.getElementById('district').value;
    const placeSelect = document.getElementById('place');
    placeSelect.innerHTML = '<option value="">-- Choose Place --</option>';
    
    if (locationData[dist]) {
        locationData[dist].forEach(p => {
            placeSelect.innerHTML += `<option value="${p}">${p}</option>`;
        });
    }
}

// Handle Form Submit
document.getElementById('billingForm').onsubmit = function(e) {
    e.preventDefault();
    const now = new Date();
    const billNo = bills.length > 0 ? bills[bills.length - 1].billNo + 1 : 1;

    const newEntry = {
        billNo: billNo,
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        district: document.getElementById('district').value,
        place: document.getElementById('place').value,
        name: document.getElementById('name').value,
        things: document.getElementById('things').value,
        amount: parseFloat(document.getElementById('amount').value)
    };

    bills.push(newEntry);
    localStorage.setItem('pos_bills_v2', JSON.stringify(bills));
    updateBillNo();
    alert("Bill #" + billNo + " Saved!");
    this.reset();
};

function renderTable(data) {
    const tbody = document.getElementById('tableBody');
    const totalDisp = document.getElementById('totalDisplay');
    
    if (!tbody || !totalDisp) return; // safety check
    
    tbody.innerHTML = '';
    let total = 0;
    
    if (!data || data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px; color:#999;">No bills found</td></tr>';
        totalDisp.innerText = '0';
        return;
    }

    data.forEach(item => {
        total += item.amount;
        tbody.innerHTML += `
            <tr>
                <td><strong>#${item.billNo}</strong></td>
                <td>${item.date}<br><small>${item.time}</small></td>
                <td>${item.district}</td>
                <td>${item.place}</td>
                <td>${item.name}</td>
                <td>₹${item.amount.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                <td>
                    <button class="btn-print" onclick="printBill(${item.billNo})">Print</button>
                    <button class="btn-del" onclick="deleteBill(${item.billNo})">X</button>
                </td>
            </tr>
        `;
    });
    totalDisp.innerText = total.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
}

function printBill(no) {
    const bill = bills.find(b => b.billNo === no);
    if (!bill) return;

    document.getElementById('r-no').innerText = bill.billNo;
    document.getElementById('r-date').innerText = bill.date;
    document.getElementById('r-time').innerText = bill.time;
    document.getElementById('r-name').innerText = bill.name;
    document.getElementById('r-loc').innerText = bill.district + " / " + bill.place;
    document.getElementById('r-items').innerText = bill.things;
    document.getElementById('r-amount').innerText = bill.amount;

    window.print();
}

function searchData() {
    const val = document.getElementById('searchInput').value.toLowerCase().trim();
    
    // If search is empty, show all bills
    if (!val) {
        renderTable(bills);
        return;
    }
    
    const filtered = bills.filter(b => 
        (b.name && b.name.toLowerCase().includes(val)) || 
        (b.billNo && b.billNo.toString().includes(val)) ||
        (b.district && b.district.toLowerCase().includes(val)) ||
        (b.place && b.place.toLowerCase().includes(val)) ||
        (b.things && b.things.toLowerCase().includes(val))
    );
    renderTable(filtered);
}

function deleteBill(no) {
    if(confirm("Delete Bill #" + no + "?")) {
        bills = bills.filter(b => b.billNo !== no);
        localStorage.setItem('pos_bills_v2', JSON.stringify(bills));
        renderTable(bills);
        updateBillNo();
    }
}

function clearAllData() {
    if(confirm("DANGER: WIPE ALL DATA?")) {
        bills = [];
        localStorage.clear();
        renderTable([]);
        updateBillNo();
    }
}

function updateBillNo() {
    const next = bills.length > 0 ? bills[bills.length - 1].billNo + 1 : 1;
    document.getElementById('nextBillNo').innerText = next;
}

function downloadExcel() {
    const ws = XLSX.utils.json_to_sheet(bills);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sales");
    XLSX.writeFile(wb, "Sales_Report.xlsx");
}

// Merchant QR: upload, preview, show to customer
function loadMerchantQr() {
    const data = localStorage.getItem('merchant_qr');
    const preview = document.getElementById('qrPreview');
    const displayPage = document.getElementById('merchantQrDisplayPage');
    if (data) {
        if (preview) { preview.src = data; preview.style.display = 'block'; }
        if (displayPage) displayPage.src = data;
    } else {
        if (preview) { preview.src = ''; preview.style.display = 'none'; }
        if (displayPage) displayPage.src = '';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // merchant QR handlers
    const fileInput = document.getElementById('qrFileInput');
    const showBtn = document.getElementById('showQrBtn');
    const clearBtn = document.getElementById('clearQrBtn');

    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function() {
                try { localStorage.setItem('merchant_qr', reader.result); } catch (err) {
                    alert('Unable to save QR image (storage limit?).');
                }
                loadMerchantQr();
            };
            reader.readAsDataURL(file);
        });
    }

    if (showBtn) {
        showBtn.addEventListener('click', function() {
            const data = localStorage.getItem('merchant_qr');
            if (!data) { alert('Upload a QR image first.'); return; }
            // set amount from current amount input, fallback to 0.00
            const amountField = document.getElementById('amount');
            const amount = amountField && amountField.value ? parseFloat(amountField.value).toFixed(2) : '0.00';
            const amountSpan = document.getElementById('qrPageAmount');
            if (amountSpan) amountSpan.innerText = amount;
            // ensure qr image on page is updated
            loadMerchantQr();
            // show amount on QR page
            showAmountOnQrPage = true;
            // navigate to the qr page
            showPage('qr');
        });
    }

    const showOnlyBtn = document.getElementById('showQrOnlyBtn');
    if (showOnlyBtn) {
        showOnlyBtn.addEventListener('click', function() {
            const data = localStorage.getItem('merchant_qr');
            if (!data) { alert('Upload a QR image first.'); return; }
            // ensure qr image on page is updated
            loadMerchantQr();
            // hide amount on QR page
            showAmountOnQrPage = false;
            // navigate to the qr page
            showPage('qr');
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', function() {
            if (!confirm('Remove stored merchant QR image?')) return;
            localStorage.removeItem('merchant_qr');
            loadMerchantQr();
        });
    }

    // Load preview on start
    loadMerchantQr();
});

