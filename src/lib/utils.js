export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function initials(name = '?') {
  if (name.toLowerCase().startsWith('anh ')) {
    return (name.split(' ')[1] || 'A')[0].toUpperCase();
  }
  return name[0]?.toUpperCase() || '?';
}

export function statusBadge(status) {
  return {
    Done: 'badge-green',
    'Đang làm': 'badge-orange',
    Review: 'badge-blue',
    Todo: 'badge-gray',
    Block: 'badge-red',
  }[status] || 'badge-gray';
}

export function priorityClass(priority) {
  return { High: 'badge-red', Medium: 'badge-orange', Low: 'badge-green' }[priority] || 'badge-gray';
}

export function statusColor(status) {
  return {
    Done: '#4ade80',
    'Đang làm': '#f59e0b',
    Review: '#60a5fa',
    Todo: '#94a3b8',
    Block: '#f87171',
  }[status] || '#94a3b8';
}

export function priorityColor(priority) {
  return { High: '#f87171', Medium: '#facc15', Low: '#4ade80' }[priority] || '#94a3b8';
}

export function taskStats(tasks) {
  return {
    done: tasks.filter(task => task.status === 'Done').length,
    inprog: tasks.filter(task => task.status === 'Đang làm').length,
    review: tasks.filter(task => task.status === 'Review').length,
    todo: tasks.filter(task => task.status === 'Todo').length,
    block: tasks.filter(task => task.status === 'Block').length,
  };
}

export function deptColor(dept) {
  return {
    Lead: '#6366f1',
    Strategy: '#a855f7',
    Content: '#60a5fa',
    Photo: '#f59e0b',
    Design: '#4ade80',
    Edit: '#f87171',
  }[dept] || '#94a3b8';
}

export function nextId(prefix) {
  return `${prefix}${Date.now()}${Math.floor(Math.random() * 1000)}`;
}
