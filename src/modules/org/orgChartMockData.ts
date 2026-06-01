import type { OrgNode, OrgRelation } from './orgChartTypes';

export const orgChartNodes: OrgNode[] = [
  {
    id: 'ceo',
    type: 'individualNode',
    position: { x: 600, y: 0 },
    data: {
      expanded: true,
      onToggle: () => {},
      person: {
        id: 'ceo',
        name: 'Hoàng',
        title: 'Chief Executive Officer',
        avatar: 'H',
        color: '#5A185D',
      },
    },
  },
  {
    id: 'ops-lead',
    type: 'individualNode',
    position: { x: 300, y: 160 },
    data: {
      expanded: true,
      onToggle: () => {},
      person: {
        id: 'ops-lead',
        name: 'Lucas',
        title: 'Operations Director',
        avatar: 'L',
        color: '#5D4037',
      },
    },
  },
  {
    id: 'strategy-lead',
    type: 'individualNode',
    position: { x: 900, y: 160 },
    data: {
      expanded: true,
      onToggle: () => {},
      person: {
        id: 'strategy-lead',
        name: 'Muối',
        title: 'Chief Strategy Officer',
        avatar: 'M',
        color: '#287b7b',
      },
    },
  },
  {
    id: 'video-team',
    type: 'teamGroupNode',
    position: { x: 100, y: 380 },
    data: {
      teamName: 'Video Team',
      accent: '#f87171',
      expanded: true,
      onToggle: () => {},
      members: [
        { id: 'cua', name: 'Cua', title: 'Video Editor', avatar: 'C', color: '#f87171' },
        { id: 'hai-duong', name: 'Hải Dương', title: 'Video Editor', avatar: 'H', color: '#f87171' },
      ],
    },
  },
  {
    id: 'content-team',
    type: 'teamGroupNode',
    position: { x: 550, y: 380 },
    data: {
      teamName: 'Content Team',
      accent: '#60a5fa',
      expanded: true,
      onToggle: () => {},
      members: [
        { id: 'matthew', name: 'Matthew', title: 'Content Lead', avatar: 'M', color: '#60a5fa' },
        { id: 'yen', name: 'Yến', title: 'Content Writer', avatar: 'Y', color: '#60a5fa' },
        { id: 'phi', name: 'Phi', title: 'Content Intern', avatar: 'P', color: '#60a5fa' },
        { id: 'tram', name: 'Trâm', title: 'Content Intern', avatar: 'T', color: '#60a5fa' },
      ],
    },
  },
  {
    id: 'design-team',
    type: 'teamGroupNode',
    position: { x: 1000, y: 380 },
    data: {
      teamName: 'Design Team',
      accent: '#4ade80',
      expanded: true,
      onToggle: () => {},
      members: [
        { id: 'long', name: 'anh Long', title: 'Photo + Design', avatar: 'L', color: '#f59e0b' },
        { id: 'ky', name: 'anh Kỳ', title: 'Designer All Brands', avatar: 'K', color: '#4ade80' },
        { id: 'kien', name: 'anh Kiên', title: 'Designer Bảo Duyên', avatar: 'K', color: '#4ade80' },
        { id: 'huan', name: 'anh Huân', title: 'Designer', avatar: 'H', color: '#4ade80' },
      ],
    },
  },
];

export const orgChartRelations: OrgRelation[] = [
  { id: 'ceo-ops', source: 'ceo', target: 'ops-lead' },
  { id: 'ceo-strategy', source: 'ceo', target: 'strategy-lead' },
  { id: 'ops-video', source: 'ops-lead', target: 'video-team' },
  { id: 'strategy-content', source: 'strategy-lead', target: 'content-team' },
  { id: 'strategy-design', source: 'strategy-lead', target: 'design-team' },
];
