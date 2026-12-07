const STORAGE_KEY = 'weekly_timetable_v1';

const defaultSchedule = [
  { day: 'Monday', slots: ['Data Structures', 'Discrete Math', 'Computer Networks', 'DSA Lab', 'DSA Lab'] },
  { day: 'Tuesday', slots: ['Operating Systems', 'Python Programming', 'Database Systems', 'Web Dev Practice', 'Library'] },
  { day: 'Wednesday', slots: ['Data Structures', 'Computer Networks', 'Operating Systems', 'OS Lab', 'OS Lab'] },
  { day: 'Thursday', slots: ['Database Systems', 'Discrete Math', 'Python Programming', 'Mini Project', 'Mentoring'] },
  { day: 'Friday', slots: ['Computer Networks', 'Data Structures', 'Web Engineering', 'Coding Club', 'Free Slot'] },
];

let schedule = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || structuredClone(defaultSchedule);

const tbody = document.getElementById('timetable-body');
const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(schedule));
}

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
      td.addEventListener('click', () => {
        const updated = prompt(`Edit ${row.day} slot:`, schedule[dayIdx].slots[slotIdx]);
        if (updated !== null && updated.trim() !== '') {
          schedule[dayIdx].slots[slotIdx] = updated.trim();
          save();
          render();
        }
      });
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });
}

document.getElementById('reset-btn').addEventListener('click', () => {
  schedule = structuredClone(defaultSchedule);
  save();
  render();
});

render();
