import InlineMessage from '@/components/InlineMessage';
import Reveal from '@/components/Reveal';
import Screen from '@/components/Screen';
import ScreenHeader from '@/components/ScreenHeader';

/**
 * News about app versions and updates. Empty until the app can check for new versions.
 */
const Notifications = () => {
  return (
    <Screen>
      <ScreenHeader title="Notifications" subtitle="Versions and updates" />
      <Reveal order={0}>
        <InlineMessage
          type="info"
          title="No notifications yet"
          description="Update notifications are coming soon."
        />
      </Reveal>
    </Screen>
  );
};

export default Notifications;
