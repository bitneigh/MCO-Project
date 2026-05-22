// ===================================================
// CENTRALIZED BACKEND CONFIGURATION DOCK
// ===================================================
const USE_SPRING_BOOT = true; // Switch to false to test using browser storage temporarily
const API_BASE_URL = "http://localhost:8080/api/election";

const POSITIONS = ["President", "Vice President", "Secretary", "Treasurer", "Auditor", "Business Manager", "Sargent at arms", "Escort", "Muse"];
let db = { candidates: POSITIONS.map(p => ({ pos: p, entries: [] })), voters: [], deadline: "" };
let currentUser = null;

window.addEventListener('DOMContentLoaded', () => {
    loadDataFromServer();
    refreshIcons();
});

function refreshIcons() {
    if(window.lucide) window.lucide.createIcons();
}

async function loadDataFromServer() {
    if (USE_SPRING_BOOT) {
        try {
            const response = await fetch(`${API_BASE_URL}/data`);
            if(response.ok) {
                db = await response.json();
            }
        } catch (err) {
            console.warn("Backend server connection missing. Utilizing local fallback storage.", err);
            readLocalStorageFallback();
        }
    } else {
        readLocalStorageFallback();
    }
}

function readLocalStorageFallback() {
    const raw = localStorage.getItem('vote_os_local_db');
    if (raw) db = JSON.parse(raw);
}

function startSystem() {
    document.getElementById('screen-lobby').classList.add('exit');
    showScreen('screen-login');
}

function handleLogin() {
    const u_id = document.getElementById('idInput').value.trim();
    if (u_id.length === 4) {
        currentUser = { id: u_id, role: "admin" };
        setupNav('admin');
        showScreen('admin-edit');
    } else if (u_id.length === 6) {
        currentUser = { id: u_id, role: "student" };
        setupNav('student');
        showScreen('student-home');
    } else {
        alert("Verification Rejected. (Admin ID: 4 characters, Student ID: 6 characters)");
    }
}

function setupNav(role) {
    const nav = document.getElementById('bottom-nav');
    nav.style.display = 'flex';
    if (role === 'admin') {
        nav.innerHTML = `
            <button class="nav-item" id="nav-edit" onclick="showScreen('admin-edit')"><i data-lucide="settings"></i><span>Console</span></button>
            <button class="nav-item" id="nav-stats" onclick="showScreen('admin-stats')"><i data-lucide="bar-chart-3"></i><span>Stats</span></button>
            <button class="nav-item" id="nav-set" onclick="showScreen('settings')"><i data-lucide="user"></i><span>System</span></button>
        `;
    } else {
        nav.innerHTML = `
            <button class="nav-item" id="nav-home" onclick="showScreen('student-home')"><i data-lucide="layout-dashboard"></i><span>Live</span></button>
            <button class="nav-item" id="nav-vote" onclick="showScreen('student-vote')"><i data-lucide="check-square"></i><span>Ballot</span></button>
            <button class="nav-item" id="nav-set" onclick="showScreen('settings')"><i data-lucide="user"></i><span>System</span></button>
        `;
    }
    refreshIcons();
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');

    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    if(screenId === 'admin-edit' && document.getElementById('nav-edit')) document.getElementById('nav-edit').classList.add('active');
    if(screenId === 'admin-stats' && document.getElementById('nav-stats')) document.getElementById('nav-stats').classList.add('active');
    if(screenId === 'student-home' && document.getElementById('nav-home')) document.getElementById('nav-home').classList.add('active');
    if(screenId === 'student-vote' && document.getElementById('nav-vote')) document.getElementById('nav-vote').classList.add('active');

    if (screenId === 'admin-edit') renderAdminEdit();
    else if (screenId === 'admin-stats') renderAdminStats();
    else if (screenId === 'student-home') renderRankings();
    else if (screenId === 'student-vote') renderBallot();

    if (currentUser) {
        document.getElementById('set-name').innerText = currentUser.role.toUpperCase();
        document.getElementById('set-id').innerText = `UID: ${currentUser.id}`;
        document.getElementById('admin-tools').style.display = currentUser.role === 'admin' ? 'block' : 'none';
    }
    refreshIcons();
}

function renderAdminEdit() {
    document.getElementById('deadlineInput').value = db.deadline || '';
    const area = document.getElementById('edit-area');
    let html = "";

    db.candidates.forEach((p, p_idx) => {
        html += `
        <div class="glass card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
                <h3 style="color:var(--primary)">${p.pos}</h3>
                <button class="btn btn-sm" style="background:rgba(255,255,255,0.1)" onclick="addCandidate(${p_idx})">+ Profile</button>
            </div>
            <div id="entries-${p_idx}">`;

        p.entries.forEach((c, c_idx) => {
            const color = c.color || '#6366f1';
            html += `
                <div style="padding:15px; border-radius:12px; background:rgba(0,0,0,0.2); margin-bottom:10px; border-left: 4px solid ${color}">
                    <input type="text" value="${c.name}" class="name-in" data-p="${p_idx}" data-c="${c_idx}" placeholder="Candidate Name" onchange="updateCandidateData(this, 'name', ${p_idx}, ${c_idx})">
                    <div class="color-picker-wrapper">
                        <span>Partylist Color:</span>
                        <input type="color" value="${color}" class="color-in" data-p="${p_idx}" data-c="${c_idx}" onchange="updateCandidateData(this, 'color', ${p_idx}, ${c_idx})">
                    </div>
                </div>`;
        });
        html += "</div></div>";
    });
    area.innerHTML = html;
}

function addCandidate(p_idx) {
    db.candidates[p_idx].entries.push({ name: "", votes: 0, color: "#6366f1" });
    renderAdminEdit();
}

function updateCandidateData(element, field, p_idx, c_idx) {
    db.candidates[p_idx].entries[c_idx][field] = element.value;
}

async function saveData() {
    db.deadline = document.getElementById('deadlineInput').value;

    if (USE_SPRING_BOOT) {
        try {
            const res = await fetch(`${API_BASE_URL}/save`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(db)
            });
            if(res.ok) alert("Configuration saved and synchronized on Spring Boot server.");
        } catch (err) { alert("Communication breakdown with Spring Boot instance."); }
    } else {
        localStorage.setItem('vote_os_local_db', JSON.stringify(db));
        alert("Configuration saved to Local Storage.");
    }
}

function renderRankings() {
    const area = document.getElementById('ranking-area');
    const total = db.voters ? db.voters.length : 0;
    let html = "";

    if (db.deadline) {
        html += `<div style='margin-bottom:20px; text-align:center; font-size:0.8rem; opacity:0.6'>Closes at: ${db.deadline.replace('T', ' ')}</div>`;
    }

    db.candidates.forEach(p => {
        if (!p.entries || !p.entries.some(c => c.name)) return;
        html += `<div class='glass card'><h4>${p.pos}</h4>`;
        p.entries.forEach(c => {
            if (!c.name) return;
            const pct = total > 0 ? (c.votes / total) * 100 : 0;
            const color = c.color || 'var(--primary)';
            html += `
                <div style="margin-top:15px;">
                    <div style="display:flex; justify-content:space-between; font-size:0.9rem;">
                        <span>${c.name}</span>
                        <strong>${c.votes} votes (${Math.floor(pct)}%)</strong>
                    </div>
                    <div class="chart-track">
                        <div class="chart-thumb" style="width:${pct}%; background:${color}; box-shadow: 0 0 10px ${color}66"></div>
                    </div>
                </div>`;
        });
        html += "</div>";
    });
    area.innerHTML = html || `<div class='glass card' style='text-align:center; opacity:0.5;'>No election metrics initialized yet.</div>`;
}

function renderBallot() {
    const area = document.getElementById('ballot-area');
    document.getElementById('vote-btn').style.display = 'block';

    if (db.deadline) {
        const now = new Date();
        const endTime = new Date(db.deadline);
        if (now > endTime) {
            area.innerHTML = "<div class='glass card' style='text-align:center; border: 1px solid var(--accent)'><h2>Voting Closed</h2><p>The voting deadline has passed.</p></div>";
            document.getElementById('vote-btn').style.display = 'none';
            return;
        }
    }

    if (db.voters && db.voters.includes(currentUser.id)) {
        area.innerHTML = "<div class='glass card' style='text-align:center'><h2>Record Found</h2><p>You have already cast your ballot.</p></div>";
        document.getElementById('vote-btn').style.display = 'none';
        return;
    }

    let html = "";
    db.candidates.forEach(p => {
        if (!p.entries || !p.entries.some(c => c.name)) return;
        html += `<div class='glass card'><h3>${p.pos}</h3>`;
        p.entries.forEach(c => {
            if (c.name) {
                html += `
                <label style="display:flex; align-items:center; gap:15px; padding:12px; border-radius:12px; background:rgba(255,255,255,0.03); margin:8px 0; cursor:pointer;">
                    <input type="radio" name="${p.pos}" value="${c.name}" style="width:20px; height:20px;">
                    <span style="border-left: 3px solid ${c.color || '#fff'}; padding-left:10px;">${c.name}</span>
                </label>`;
            }
        });
        html += "</div>";
    });
    area.innerHTML = html || `<div class='glass card' style='text-align:center; opacity:0.5;'>The digital ballot sheet is empty.</div>`;
}

async function submitVote() {
    const selected = document.querySelectorAll('input[type="radio"]:checked');
    if (selected.length === 0) {
        alert("Please cast your choice for at least one position.");
        return;
    }

    selected.forEach(inp => {
        const posName = inp.name;
        const candName = inp.value;
        db.candidates.forEach(p => {
            if (p.pos === posName) {
                p.entries.forEach(c => {
                    if (c.name === candName) c.votes += 1;
                });
            }
        });
    });

    db.voters.push(currentUser.id);

    if (USE_SPRING_BOOT) {
        try {
            await fetch(`${API_BASE_URL}/vote`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ studentId: currentUser.id, updatedDb: db })
            });
        } catch (err) { console.error("Error logging remote ballot to server architecture backend.", err); }
    } else {
        localStorage.setItem('vote_os_local_db', JSON.stringify(db));
    }
    showScreen('student-home');
}

function renderAdminStats() {
    const area = document.getElementById('stats-area');
    area.innerHTML = `
        <div class='glass card' style='text-align:center'>
            <p style='opacity:0.6'>Turnout</p>
            <h1 style='font-size:4rem'>${db.voters ? db.voters.length : 0}</h1>
            <p>Verified Ballots Processed</p>
        </div>`;
}

async function resetSystem() {
    if (confirm("Are you sure? This will clear all data from the database system.")) {
        if (USE_SPRING_BOOT) {
            try { await fetch(`${API_BASE_URL}/reset`, { method: 'POST' }); } catch(e){}
        }
        localStorage.removeItem('vote_os_local_db');
        window.location.reload();
    }
}

function logout() { window.location.reload(); }
function generateReport() { window.print(); }