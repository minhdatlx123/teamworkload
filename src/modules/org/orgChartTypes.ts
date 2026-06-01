import type { Node } from '@xyflow/react';

export type OrgPerson = {
  id: string;
  name: string;
  title: string;
  avatar: string;
  color?: string;
  notes?: string;
};

export type OrgTeamMember = OrgPerson;

export type IndividualNodeData = {
  person: OrgPerson;
  expanded: boolean;
  onToggle: (nodeId: string) => void;
  onOpenSettings?: (target: OrgEditTarget) => void;
  notes?: string;
};

export type TeamGroupNodeData = {
  teamName: string;
  accent: string;
  members: OrgTeamMember[];
  expanded: boolean;
  onToggle: (nodeId: string) => void;
  onOpenSettings?: (target: OrgEditTarget) => void;
  notes?: string;
};

export type OrgNode = Node<IndividualNodeData | TeamGroupNodeData, 'individualNode' | 'teamGroupNode' | 'teamNode'>;

export type OrgRelation = {
  id: string;
  source: string;
  target: string;
};

export type OrgEditTarget =
  | { kind: 'node'; nodeId: string }
  | { kind: 'team'; nodeId: string }
  | { kind: 'teamMember'; nodeId: string; memberId: string };
