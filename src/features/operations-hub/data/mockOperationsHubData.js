export const operationsHubLayouts = {
  lg: [
    { i: 'operations-pulse', x: 0, y: 0, w: 4, h: 3, minW: 3, minH: 2 },
    { i: 'target-progress', x: 4, y: 0, w: 4, h: 3, minW: 3, minH: 3 },
    { i: 'chat-snippet', x: 8, y: 0, w: 4, h: 3, minW: 3, minH: 2 },
    { i: 'my-tasks', x: 0, y: 3, w: 7, h: 6, minW: 5, minH: 4 },
    { i: 'projects', x: 7, y: 3, w: 5, h: 3, minW: 3, minH: 3 },
    { i: 'calendar', x: 7, y: 6, w: 5, h: 4, minW: 3, minH: 3 },
    { i: 'reminders', x: 0, y: 9, w: 7, h: 3, minW: 4, minH: 2 },
  ],
  md: [
    { i: 'operations-pulse', x: 0, y: 0, w: 5, h: 3, minW: 3, minH: 2 },
    { i: 'target-progress', x: 5, y: 0, w: 5, h: 3, minW: 3, minH: 3 },
    { i: 'my-tasks', x: 0, y: 3, w: 6, h: 6, minW: 5, minH: 4 },
    { i: 'projects', x: 6, y: 3, w: 4, h: 3, minW: 3, minH: 3 },
    { i: 'calendar', x: 6, y: 6, w: 4, h: 4, minW: 3, minH: 3 },
    { i: 'chat-snippet', x: 0, y: 9, w: 5, h: 3, minW: 3, minH: 2 },
    { i: 'reminders', x: 5, y: 10, w: 5, h: 3, minW: 3, minH: 2 },
  ],
  sm: [
    { i: 'operations-pulse', x: 0, y: 0, w: 3, h: 3, minW: 3, minH: 2 },
    { i: 'target-progress', x: 3, y: 0, w: 3, h: 3, minW: 3, minH: 3 },
    { i: 'my-tasks', x: 0, y: 3, w: 6, h: 6, minW: 4, minH: 4 },
    { i: 'projects', x: 0, y: 9, w: 3, h: 3, minW: 3, minH: 3 },
    { i: 'calendar', x: 3, y: 9, w: 3, h: 4, minW: 3, minH: 3 },
    { i: 'chat-snippet', x: 0, y: 13, w: 3, h: 3, minW: 3, minH: 2 },
    { i: 'reminders', x: 3, y: 13, w: 3, h: 3, minW: 3, minH: 2 },
  ],
  xs: [
    { i: 'operations-pulse', x: 0, y: 0, w: 4, h: 3, minW: 3, minH: 2 },
    { i: 'target-progress', x: 0, y: 3, w: 4, h: 3, minW: 3, minH: 3 },
    { i: 'my-tasks', x: 0, y: 6, w: 4, h: 6, minW: 4, minH: 4 },
    { i: 'projects', x: 0, y: 12, w: 4, h: 3, minW: 3, minH: 3 },
    { i: 'calendar', x: 0, y: 15, w: 4, h: 4, minW: 3, minH: 3 },
    { i: 'chat-snippet', x: 0, y: 19, w: 4, h: 3, minW: 3, minH: 2 },
    { i: 'reminders', x: 0, y: 22, w: 4, h: 3, minW: 3, minH: 2 },
  ],
};

export const operationsHubTaskGroups = [
  { id: 'in-progress', label: 'IN PROGRESS', statuses: ['Dang lam', 'Review'] },
  { id: 'to-do', label: 'TO DO', statuses: ['Todo', 'Block'] },
  { id: 'upcoming', label: 'UPCOMING', statuses: [] },
];

export const operationsHubWeekDays = [
  { day: 'Mon', date: '27' },
  { day: 'Tue', date: '28' },
  { day: 'Wed', date: '29' },
  { day: 'Thu', date: '30' },
  { day: 'Fri', date: '31' },
  { day: 'Sat', date: '01' },
  { day: 'Sun', date: '02' },
];

export const operationsHubReminders = [
  'Assess any new risks identified in the morning meeting.',
  'Outline key points for tomorrow stand-up meeting.',
  'Send final approval note before end of day.',
];
