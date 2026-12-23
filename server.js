const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'www')));

const state = {
  schedule: { clockIn: '08:00', clockOut: '17:00', lateToleranceMin: 10 },
  employees: [
    { idNumber: 'EMP-001', name: 'Rina Wijaya', face: true, finger: true, locked: false }
  ],
  logs: []
};

app.get('/api/health', (req, res) => {
  res.json({ app: 'APLI ABSENSI', credit: 'created: Boni Iskandar, S.Kom.', serverTime: new Date().toISOString() });
});

app.get('/api/sync/:idNumber', (req, res) => {
  const emp = state.employees.find(e => e.idNumber === req.params.idNumber);
  res.json({
    serverTime: new Date().toISOString(),
    schedule: state.schedule,
    employee: emp || null
  });
});

app.post('/api/employees', (req, res) => {
  const { idNumber, name, face, finger, locked } = req.body;
  const idx = state.employees.findIndex(e => e.idNumber === idNumber);
  const rec = { idNumber, name, face: !!face, finger: !!finger, locked: !!locked };
  if (idx >= 0) state.employees[idx] = rec; else state.employees.push(rec);
  res.json({ ok: true, employee: rec });
});

app.patch('/api/employees/:idNumber/lock', (req, res) => {
  const emp = state.employees.find(e => e.idNumber === req.params.idNumber);
  if (!emp) return res.status(404).json({ error: 'Not found' });
  emp.locked = !!req.body.locked;
  res.json({ ok: true, employee: emp });
});

app.post('/api/attendance', (req, res) => {
  const { idNumber, name, type, method, lat, lng, reason, mockLocation } = req.body;
  const emp = state.employees.find(e => e.idNumber === idNumber);
  if (emp && emp.locked) return res.status(403).json({ error: 'Aplikasi dikunci oleh Admin' });
  if (mockLocation) return res.status(400).json({ error: 'Mock GPS terdeteksi' });

  const entry = {
    id: state.logs.length + 1,
    serverTime: new Date().toISOString(),
    idNumber,
    name: emp ? emp.name : name,
    type,
    method,
    lat,
    lng,
    mapsUrl: `https://www.google.com/maps?q=${lat},${lng}`,
    reason: reason || '-'
  };
  state.logs.push(entry);
  res.status(201).json({ ok: true, entry });
});

app.get('/api/logs', (req, res) => res.json(state.logs));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`APLI ABSENSI online server running on ${PORT}`));
