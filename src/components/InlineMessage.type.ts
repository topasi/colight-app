export type InlineMessageType = 'success' | 'error' | 'warning' | 'info';

export type InlineMessageProps = {
  type: InlineMessageType;
  title: string;
  description?: string;
};
