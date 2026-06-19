/* Mock data for the SoloCare Dentist Practice Management kit. */
window.DENTIST_DATA = {
  practice: { name: 'Bright Smile Dental', branch: 'Sandton, Johannesburg' },
  user: { name: 'Lindiwe Khumalo', role: 'Receptionist' },
  kpis: [
    { label: "Today's appointments", value: '24', delta: '+3', deltaTone: 'success', icon: 'calendar', accent: 'clay', sub: '6 walk-ins' },
    { label: 'Revenue today', value: 'R 31 480', delta: '+12%', deltaTone: 'success', icon: 'wallet', accent: 'sage', sub: 'Cash R8.2k · Aid R19k' },
    { label: 'Outstanding claims', value: 'R 47 220', delta: '8 claims', deltaTone: 'neutral', icon: 'shield', accent: 'amber', sub: '3 short-paid' },
    { label: 'No-show rate', value: '6.4%', delta: '-1.2%', deltaTone: 'success', icon: 'chart', accent: 'blue', sub: 'this month' },
  ],
  queue: [
    { id: 1, name: 'Thabo Nene', service: 'Cleaning & polish', time: '09:00', status: 'inchair', pay: 'medicalaid', practitioner: 'Dr Reddy', initials: 'TN' },
    { id: 2, name: 'Anika Pretorius', service: 'Filling', time: '09:30', status: 'arrived', pay: 'cash', practitioner: 'Dr Reddy', initials: 'AP' },
    { id: 3, name: 'Sipho Dlamini', service: 'Emergency — pain', time: 'Walk-in', status: 'walkin', pay: 'cash', practitioner: 'Dr Naidoo', initials: 'SD' },
    { id: 4, name: 'Megan Botha', service: 'Check-up', time: '10:00', status: 'confirmed', pay: 'medicalaid', practitioner: 'Dr Reddy', initials: 'MB' },
    { id: 5, name: 'Yusuf Patel', service: 'Root canal (cont.)', time: '10:30', status: 'confirmed', pay: 'medicalaid', practitioner: 'Dr Naidoo', initials: 'YP' },
  ],
  diary: [
    { time: '09:00', cols: [{ name: 'Thabo Nene', service: 'Cleaning & polish', status: 'inchair', pay: 'medicalaid', span: 1 }, { name: 'Karabo M.', service: 'Consult', status: 'confirmed', pay: 'cash', span: 1 }] },
    { time: '09:30', cols: [{ name: 'Anika Pretorius', service: 'Filling', status: 'arrived', pay: 'cash', span: 2 }, null] },
    { time: '10:00', cols: [{ name: 'Megan Botha', service: 'Check-up', status: 'confirmed', pay: 'medicalaid', span: 1 }, { name: 'Sipho Dlamini', service: 'Emergency', status: 'walkin', pay: 'cash', span: 1 }] },
    { time: '10:30', cols: [null, { name: 'Yusuf Patel', service: 'Root canal', status: 'confirmed', pay: 'medicalaid', span: 2 }] },
    { time: '11:00', cols: [{ name: 'Available', service: '', status: 'free', pay: '', span: 1 }, null] },
    { time: '11:30', cols: [{ name: 'Naledi K.', service: 'Whitening', status: 'confirmed', pay: 'cash', span: 1 }, { name: 'Available', service: '', status: 'free', pay: '', span: 1 }] },
  ],
  practitioners: ['Dr Reddy', 'Dr Naidoo'],
  patient: {
    name: 'Thabo Nene', id: '8806125012083', dob: '12 Jun 1988', age: 38, cell: '082 555 1234',
    email: 'thabo.nene@gmail.com', address: '14 Rivonia Rd, Sandton', scheme: 'Discovery Health',
    plan: 'Classic Comprehensive', memberNo: '1180 5523 01', balance: 'R 640.00', consent: '14 Mar 2026',
    allergies: 'Penicillin', nextOfKin: 'Nomsa Nene · 083 555 9988',
    history: [
      { date: '14 Mar 2026', service: 'Cleaning & polish', dr: 'Dr Reddy', amount: 'R 850', pay: 'medicalaid' },
      { date: '02 Dec 2025', service: 'Filling (2 surfaces)', dr: 'Dr Reddy', amount: 'R 1 320', pay: 'medicalaid' },
      { date: '18 Jun 2025', service: 'Check-up & x-ray', dr: 'Dr Naidoo', amount: 'R 620', pay: 'cash' },
    ],
  },
  invoice: {
    number: 'INV-2026-0413', date: 'Today', patient: 'Thabo Nene',
    items: [
      { code: '8101', desc: 'Consultation', qty: 1, amount: 480 },
      { code: '8155', desc: 'Scale & polish', qty: 1, amount: 620 },
      { code: '8201', desc: 'Fluoride treatment', qty: 1, amount: 280 },
    ],
    aidCovered: 740, patientPortion: 640, total: 1380,
  },
  messages: [
    { name: 'Megan Botha', preview: 'Hi, can I move my check-up to Thursday?', time: '08:42', unread: true, initials: 'MB' },
    { name: 'Sipho Dlamini', preview: "I'm in a lot of pain, can I come in today?", time: '08:10', unread: true, initials: 'SD' },
    { name: 'Naledi Khoza', preview: 'Thank you! See you then 😊', time: 'Yest', unread: false, initials: 'NK' },
    { name: 'Yusuf Patel', preview: 'Confirmed for 10:30 ✓', time: 'Yest', unread: false, initials: 'YP' },
  ],
  thread: [
    { from: 'them', text: 'Hi, can I move my check-up to Thursday?', time: '08:42' },
    { from: 'us', text: 'Morning Megan! 👋 Sure — we have Thursday 14 March at 11:00 or 15:30. Which suits?', time: '08:50' },
    { from: 'them', text: '11:00 please', time: '08:51' },
    { from: 'us', text: "Lovely, you're booked for Thu 14 March, 11:00 with Dr Reddy. We'll send a reminder the day before. 🦷", time: '08:52' },
  ],
  reports: {
    revenue: [18, 24, 21, 29, 26, 31, 23],
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    methods: [{ label: 'Medical aid', pct: 58, color: 'var(--pay-medical-aid)' }, { label: 'Cash', pct: 22, color: 'var(--pay-cash)' }, { label: 'Card', pct: 14, color: 'var(--pay-card)' }, { label: 'EFT', pct: 6, color: 'var(--pay-eft)' }],
  },
};
