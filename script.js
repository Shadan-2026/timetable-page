const STORAGE_KEY = 'weekly_timetable_v1';

const defaultSchedule = [
  { day: 'Monday', slots: ['Data Structures', 'Discrete Math', 'Computer Networks', 'DSA Lab', 'DSA Lab'] },
  { day: 'Tuesday', slots: ['Operating Systems', 'Python Programming', 'Database Systems', 'Web Dev Practice', 'Library'] },
  { day: 'Wednesday', slots: ['Data Structures', 'Computer Networks', 'Operating Systems', 'OS Lab', 'OS Lab'] },
  { day: 'Thursday', slots: ['Database Systems', 'Discrete Math', 'Python Programming', 'Mini Project', 'Mentoring'] },
  { day: 'Friday', slots: ['Computer Networks', 'Data Structures', 'Web Engineering', 'Coding Club', 'Free Slot'] },
];

function cloneDefaults() {
  return defaultSchedule.map((row) => ({ day: row.day, slots: [...row.slots] }));
}

function safeLoad() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaults();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : cloneDefaults();
  } catch {
    return cloneDefaults();
  }
}

function safeSave(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

let schedule = safeLoad();

const tbody = document.getElementById('timetable-body');
const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });

function render() {
  tbody.innerHTML = '';

  schedule.forEach((row, dayIdx) => {
    const tr = document.createElement('tr');
    if (row.day === todayName) tr.className = 'today';

    const dayTd = document.createElement('td');
    dayTd.className = 'day-cell';
    dayTd.textContent = row.day;
    tr.appendChild(dayTd);

    row.slots.forEach((slotText, slotIdx) => {
      const td = document.createElement('td');
      td.className = 'editable';
      td.textContent = slotText;
      td.title = 'Click to edit';
      td.addEventListener('click', () => startInlineEdit(td, dayIdx, slotIdx));
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });
}

function startInlineEdit(td, dayIdx, slotIdx) {
  if (td.querySelector('input')) return;
  const current = schedule[dayIdx].slots[slotIdx];
  td.textContent = '';

  const input = document.createElement('input');
  input.type = 'text';
  input.value = current;
  input.style.width = '100%';
  input.style.padding = '4px 6px';
  input.style.font = 'inherit';
  input.style.border = '1px solid #2563eb';
  input.style.borderRadius = '4px';

  const commit = () => {
    const next = input.value.trim();
    if (next) {
      schedule[dayIdx].slots[slotIdx] = next;
      safeSave(schedule);
    }
    render();
  };

  input.addEventListener('blur', commit);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      commit();
    } else if (e.key === 'Escape') {
      render();
    }
  });

  td.appendChild(input);
  input.focus();
  input.select();
}

document.getElementById('reset-btn').addEventListener('click', () => {
  schedule = cloneDefaults();
  safeSave(schedule);
  render();
});

render();
