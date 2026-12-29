import type { ConnectionStatus } from '@/hooks/useLighting.type';

export type ConnectionCardProps = {
  status: ConnectionStatus;
  error: string | null;
  areOutputsDisabled: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
};
