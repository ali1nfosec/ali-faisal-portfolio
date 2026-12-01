(() => {
  const STORAGE_KEY = 'athar-demo-state-v1';
  const ROLE_KEY = 'athar-demo-role-v1';
  const VOLUNTEER_ID_KEY = 'athar-demo-volunteer-id-v1';
  const initialState = {
    volunteers: [
      { id: 'v-101', name: 'Maha Nasser', area: 'Community outreach', skills: ['Facilitation', 'Arabic'], active: true },
      { id: 'v-102', name: 'Omar Saleh', area: 'Digital literacy', skills: ['Linux', 'Training'], active: true },
      { id: 'v-103', name: 'Reem Hadi', area: 'Logistics', skills: ['Inventory', 'Coordination'], active: true }
    ],
    tasks: [
      { id: 't-201', title: 'Prepare digital safety workshop', assignee: 'v-102', priority: 'high', status: 'progress' },
      { id: 't-202', title: 'Confirm school-kit inventory', assignee: 'v-103', priority: 'normal', status: 'assigned' },
      { id: 't-203', title: 'Translate family guide', assignee: 'v-101', priority: 'normal', status: 'done' }
    ],
    hours: [
      { id: 'h-301', volunteer: 'v-101', hours: 2.5, note: 'Family guide review', date: '2026-11-29' },
      { id: 'h-302', volunteer: 'v-102', hours: 3, note: 'Workshop preparation', date: '2026-11-30' },
      { id: 'h-303', volunteer: 'v-103', hours: 1.5, note: 'Inventory check', date: '2026-11-30' }
    ],
    needs: [
      { id: 'n-401', title: '10 refurbished laptops', priority: 'urgent', context: 'For the digital literacy workshop', status: 'open' },
      { id: 'n-402', title: 'Arabic printing supplies', priority: 'normal', context: 'For family safety handouts', status: 'received' }
    ],
    activity: [
      { text: 'Demo data loaded', date: '2026-12-01 09:00' },
      { text: 'Task “Prepare digital safety workshop” moved to In progress', date: '2026-12-01 09:02' },
      { text: 'Fictional report boundary reviewed', date: '2026-12-01 09:05' }
    ]
  };
  let state;
  let role = localStorage.getItem(ROLE_KEY) || 'coordinator';
  let volunteerId = localStorage.getItem(VOLUNTEER_ID_KEY) || '';
  const $ = (id) => document.getElementById(id);
  const lang = () => window.siteLang === 'ar';
  const text = (en, ar) => lang() ? ar : en;
  const clone = (obj) => JSON.parse(JSON.stringify(obj));
  const uid = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  const load = () => { try { state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || clone(initialState); } catch { state = clone(initialState); } };
  const nameOf = (id) => state.volunteers.find((v) => v.id === id)?.name || text('Unassigned', 'غير مسند');
  const totalHours = () => state.hours.reduce((sum, item) => sum + Number(item.hours || 0), 0);
  const stamp = () => new Date().toISOString().slice(0, 16).replace('T', ' ');
  const audit = (en, ar) => { state.activity.unshift({ text: text(en, ar), date: stamp() }); state.activity = state.activity.slice(0, 8); };
  const can = (permission) => {
    if (role === 'coordinator') return true;
    if (role === 'volunteer') return ['view', 'log-hours', 'move-assigned'].includes(permission);
    return permission === 'view';
  };
  function renderRole() {
    const select = $('roleSelect');
    if (select) select.value = role;
    const identity = $('volunteerSelect');
    const identityWrap = $('volunteerIdentityWrap');
    if (identity) {
      identity.replaceChildren();
      state.volunteers.forEach((volunteer) => {
        const option = document.createElement('option');
        option.value = volunteer.id;
        option.textContent = volunteer.name;
        identity.appendChild(option);
      });
      if (!state.volunteers.some((volunteer) => volunteer.id === volunteerId)) volunteerId = state.volunteers[0]?.id || '';
      identity.value = volunteerId;
      identity.disabled = role !== 'volunteer';
    }
    if (identityWrap) identityWrap.hidden = role !== 'volunteer';
    document.querySelectorAll('[data-coordinator-only]').forEach((el) => { el.hidden = !can('manage'); });
  }
  function renderStats() {
    $('statVolunteers').textContent = state.volunteers.filter((v) => v.active).length;
    $('statTasks').textContent = state.tasks.filter((t) => t.status !== 'done').length;
    $('statHours').textContent = totalHours().toFixed(1);
    $('statNeeds').textContent = state.needs.filter((n) => n.status !== 'received').length;
    $('reportHours').textContent = totalHours().toFixed(1);
    $('reportDone').textContent = state.tasks.filter((t) => t.status === 'done').length;
    $('reportUrgent').textContent = state.needs.filter((n) => n.priority === 'urgent' && n.status !== 'received').length;
    $('reportActive').textContent = state.volunteers.filter((v) => v.active).length;
  }
  function renderDashboard() {
    const statuses = [['draft', text('Draft', 'مسودة')], ['assigned', text('Assigned', 'مسندة')], ['progress', text('In progress', 'قيد التنفيذ')], ['done', text('Done', 'مكتملة')]];
    $('workflowSummary').innerHTML = statuses.map(([key, label]) => `<div class="timeline-item"><time>${state.tasks.filter((t) => t.status === key).length}</time><div><h3>${label}</h3><p>${text('tasks currently in this state', 'مهام في هذه الحالة')}</p></div></div>`).join('');
    $('activityList').innerHTML = state.activity.slice(0, 5).map((item) => `<details><summary>${escapeHtml(item.text)}</summary><p>${escapeHtml(item.date)}</p></details>`).join('') || `<p class="muted">${text('No audit events yet.', 'لا توجد أحداث مسجلة بعد.')}</p>`;
  }
  function renderVolunteers() {
    $('volunteerRows').innerHTML = state.volunteers.map((v) => {
      const hours = state.hours.filter((h) => h.volunteer === v.id).reduce((sum, h) => sum + Number(h.hours), 0).toFixed(1);
      const actions = can('manage') ? `<div class="table-actions"><button type="button" data-edit-volunteer="${v.id}">${text('Edit', 'تعديل')}</button><button type="button" data-delete-volunteer="${v.id}">${text('Delete', 'حذف')}</button></div>` : '<span class="muted">—</span>';
      return `<tr><td><strong>${escapeHtml(v.name)}</strong></td><td>${escapeHtml(v.area)}</td><td>${v.skills.map(escapeHtml).join(', ')}</td><td>${hours}</td><td>${actions}</td></tr>`;
    }).join('');
    const visibleVolunteers = role === 'volunteer' ? state.volunteers.filter((v) => v.id === volunteerId) : state.volunteers;
    const options = visibleVolunteers.map((v) => `<option value="${v.id}">${escapeHtml(v.name)}</option>`).join('');
    $('taskAssignee').innerHTML = `<option value="">${text('Unassigned', 'غير مسند')}</option>${options}`;
    $('hoursVolunteer').innerHTML = options;
  }
  function renderTasks() {
    const labels = { draft: text('Draft', 'مسودة'), assigned: text('Assigned', 'مسندة'), progress: text('In progress', 'قيد التنفيذ'), done: text('Done', 'مكتملة') };
    $('taskRows').innerHTML = state.tasks.map((t) => {
      const canMove = can('manage') || (role === 'volunteer' && t.assignee === volunteerId);
      const next = { draft: 'assigned', assigned: 'progress', progress: 'done', done: 'draft' }[t.status];
      const action = canMove ? `<div class="table-actions"><button type="button" data-move-task="${t.id}">${text('Move to', 'نقل إلى')} ${labels[next]}</button></div>` : '<span class="muted">—</span>';
      return `<tr><td><strong>${escapeHtml(t.title)}</strong></td><td>${escapeHtml(nameOf(t.assignee))}</td><td><span class="status ${t.priority === 'high' ? 'urgent' : ''}">${t.priority === 'high' ? text('High', 'عالية') : text('Normal', 'عادية')}</span></td><td><span class="status ${t.status}">${labels[t.status]}</span></td><td>${action}</td></tr>`;
    }).join('');
  }
  function renderHours() {
    $('hoursRows').innerHTML = state.hours.slice().reverse().map((h) => `<tr><td>${escapeHtml(nameOf(h.volunteer))}</td><td>${Number(h.hours).toFixed(2)}</td><td>${escapeHtml(h.note)}</td><td>${escapeHtml(h.date)}</td></tr>`).join('');
  }
  function renderNeeds() {
    $('needRows').innerHTML = state.needs.map((n) => `<tr><td><strong>${escapeHtml(n.title)}</strong></td><td><span class="status ${n.priority === 'urgent' ? 'urgent' : ''}">${n.priority === 'urgent' ? text('Urgent', 'عاجلة') : text('Normal', 'عادية')}</span></td><td>${escapeHtml(n.context)}</td><td><span class="status ${n.status}">${n.status === 'received' ? text('Received', 'تم الاستلام') : text('Open', 'مفتوحة')}</span></td><td>${can('manage') && n.status !== 'received' ? `<div class="table-actions"><button type="button" data-receive-need="${n.id}">${text('Mark received', 'تحديد كمستلمة')}</button></div>` : '<span class="muted">—</span>'}</td></tr>`).join('');
  }
  function renderAll() { renderRole(); renderStats(); renderDashboard(); renderVolunteers(); renderTasks(); renderHours(); renderNeeds(); }
  function escapeHtml(value) { return String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char])); }
  function reset() { state = clone(initialState); save(); audit('Demo reset to fictional seed data', 'تمت إعادة العرض إلى البيانات الخيالية الأولية'); save(); renderAll(); window.showSiteToast(text('Demo reset. No real data was affected.', 'تمت إعادة ضبط العرض. لم تتأثر أي بيانات حقيقية.')); }
  function safeCsvCell(value) {
    const cell = String(value ?? '');
    // Prefix formula-like values even when whitespace/control characters come first.
    return /^[\s\u0000-\u001f]*[=+\-@]/.test(cell) ? `'${cell}` : cell;
  }
  function downloadReport() {
    const rows = [['type', 'name_or_title', 'status_or_area', 'value', 'note'], ...state.volunteers.map((v) => ['volunteer', v.name, v.area, state.hours.filter((h) => h.volunteer === v.id).reduce((s, h) => s + Number(h.hours), 0).toFixed(2), v.skills.join(' | ')]), ...state.tasks.map((t) => ['task', t.title, t.status, t.priority, nameOf(t.assignee)]), ...state.needs.map((n) => ['need', n.title, n.status, n.priority, n.context])];
    const csv = rows.map((row) => row.map((cell) => `"${safeCsvCell(cell).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'athar-fictional-report.csv'; a.click(); URL.revokeObjectURL(url); audit('CSV report exported from fictional state', 'تم تصدير تقرير CSV من الحالة الخيالية'); save(); renderDashboard(); window.showSiteToast(text('CSV report downloaded.', 'تم تنزيل تقرير CSV.'));
  }
  function bind() {
    document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => { document.querySelectorAll('[data-view]').forEach((b) => b.classList.remove('active')); document.querySelectorAll('.demo-view').forEach((view) => view.classList.remove('active')); button.classList.add('active'); $(`view-${button.dataset.view}`).classList.add('active'); }));
    $('roleSelect').addEventListener('change', (event) => { role = event.target.value; localStorage.setItem(ROLE_KEY, role); audit(`Demo role changed to ${role}`, `تغير دور العرض إلى ${role}`); save(); renderAll(); });
    $('volunteerSelect').addEventListener('change', (event) => { volunteerId = event.target.value; localStorage.setItem(VOLUNTEER_ID_KEY, volunteerId); audit(`Demo volunteer identity changed to ${nameOf(volunteerId)}`, `تغيرت شخصية المتطوع التجريبية إلى ${nameOf(volunteerId)}`); save(); renderAll(); });
    $('resetDemo').addEventListener('click', reset); $('exportReport').addEventListener('click', downloadReport);
    $('volunteerForm').addEventListener('submit', (event) => { event.preventDefault(); if (!can('manage')) return; const data = new FormData(event.target); state.volunteers.push({ id: uid('v'), name: data.get('name').trim(), area: data.get('area').trim(), skills: data.get('skills').split(',').map((s) => s.trim()).filter(Boolean), active: true }); audit(`Fictional volunteer “${data.get('name').trim()}” added`, `تمت إضافة المتطوع الخيالي “${data.get('name').trim()}”`); save(); event.target.reset(); renderAll(); window.showSiteToast(text('Fictional volunteer added.', 'تمت إضافة متطوع خيالي.')); });
    $('taskForm').addEventListener('submit', (event) => { event.preventDefault(); if (!can('manage')) return; const data = new FormData(event.target); state.tasks.push({ id: uid('t'), title: data.get('title').trim(), assignee: data.get('assignee'), priority: data.get('priority'), status: data.get('assignee') ? 'assigned' : 'draft' }); audit(`Task “${data.get('title').trim()}” created`, `تم إنشاء المهمة “${data.get('title').trim()}”`); save(); event.target.reset(); renderAll(); window.showSiteToast(text('Task created.', 'تم إنشاء المهمة.')); });
    $('hoursForm').addEventListener('submit', (event) => { event.preventDefault(); if (!can('log-hours')) return; const data = new FormData(event.target); state.hours.push({ id: uid('h'), volunteer: data.get('volunteer'), hours: Number(data.get('hours')), note: data.get('note').trim(), date: new Date().toISOString().slice(0, 10) }); audit(`Volunteer hours logged for ${nameOf(data.get('volunteer'))}`, `تم تسجيل ساعات تطوع لـ ${nameOf(data.get('volunteer'))}`); save(); event.target.reset(); renderAll(); window.showSiteToast(text('Hours logged.', 'تم تسجيل الساعات.')); });
    $('needForm').addEventListener('submit', (event) => { event.preventDefault(); if (!can('manage')) return; const data = new FormData(event.target); state.needs.push({ id: uid('n'), title: data.get('title').trim(), priority: data.get('priority'), context: data.get('context').trim(), status: 'open' }); audit(`Need “${data.get('title').trim()}” added`, `تمت إضافة الاحتياج “${data.get('title').trim()}”`); save(); event.target.reset(); renderAll(); window.showSiteToast(text('Need added.', 'تمت إضافة الاحتياج.')); });
    document.addEventListener('click', (event) => { const editId = event.target.closest('[data-edit-volunteer]')?.dataset.editVolunteer; if (editId && can('manage')) { const volunteer = state.volunteers.find((v) => v.id === editId); if (volunteer) { const name = window.prompt(text('Fictional volunteer name', 'اسم المتطوع الخيالي'), volunteer.name); const area = window.prompt(text('Area', 'المجال'), volunteer.area); const skills = window.prompt(text('Skills separated by commas', 'المهارات مفصولة بفواصل'), volunteer.skills.join(', ')); if (name?.trim() && area?.trim() && skills?.trim()) { volunteer.name = name.trim(); volunteer.area = area.trim(); volunteer.skills = skills.split(',').map((item) => item.trim()).filter(Boolean); audit(`Fictional volunteer “${volunteer.name}” edited`, `تم تعديل المتطوع الخيالي “${volunteer.name}”`); save(); renderAll(); } } } const deleteId = event.target.closest('[data-delete-volunteer]')?.dataset.deleteVolunteer; if (deleteId && can('manage') && window.confirm(text('Delete this fictional volunteer?', 'حذف هذا المتطوع الخيالي؟'))) { const removed = state.volunteers.find((v) => v.id === deleteId); state.volunteers = state.volunteers.filter((v) => v.id !== deleteId); if (volunteerId === deleteId) volunteerId = state.volunteers[0]?.id || ''; audit(`Fictional volunteer “${removed?.name || ''}” deleted`, `تم حذف المتطوع الخيالي “${removed?.name || ''}”`); save(); renderAll(); } const taskId = event.target.closest('[data-move-task]')?.dataset.moveTask; if (taskId && (can('manage') || can('move-assigned'))) { const task = state.tasks.find((t) => t.id === taskId); const next = { draft: 'assigned', assigned: 'progress', progress: 'done', done: 'draft' }; if (task) { task.status = next[task.status]; audit(`Task “${task.title}” moved to ${task.status}`, `تم نقل المهمة “${task.title}” إلى ${task.status}`); save(); renderAll(); } } const needId = event.target.closest('[data-receive-need]')?.dataset.receiveNeed; if (needId && can('manage')) { const need = state.needs.find((n) => n.id === needId); if (need) { need.status = 'received'; audit(`Need “${need.title}” marked received`, `تم تحديد الاحتياج “${need.title}” كمستلم`); save(); renderAll(); } } });
    window.addEventListener('languagechange', renderAll);
  }
  document.addEventListener('DOMContentLoaded', () => { load(); bind(); renderAll(); });
})();
