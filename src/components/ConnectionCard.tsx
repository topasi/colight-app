import ConnectedCard from '@/components/ConnectedCard';
import ConnectHero from '@/components/ConnectHero';
import InlineMessage from '@/components/InlineMessage';
import Reveal from '@/components/Reveal';

import type { ConnectionCardProps } from '@/components/ConnectionCard.type';

/**
 * Shows the card to connect, or the connected controller, and any messages about the connection.
 */
const ConnectionCard = ({
  status,
  error,
  areOutputsDisabled,
  onConnect,
  onDisconnect,
}: ConnectionCardProps) => {
  const isConnected = status === 'connected';

  return (
    <>
      {/* The key makes the other card appear anew. */}
      <Reveal key={isConnected ? 'connected' : 'connect'} order={0}>
        {isConnected ? (
          <ConnectedCard areOutputsDisabled={areOutputsDisabled} onDisconnect={onDisconnect} />
        ) : (
          <ConnectHero onConnect={onConnect} />
        )}
      </Reveal>
      {error && (
        <Reveal order={0}>
          <InlineMessage type="error" title="Connection problem" description={error} />
        </Reveal>
      )}
    </>
  );
};

export default ConnectionCard;
