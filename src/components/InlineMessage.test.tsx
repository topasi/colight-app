import { render, screen } from '@testing-library/react-native';

import InlineMessage from '@/components/InlineMessage';

describe('InlineMessage', () => {
  it('shows a title with an optional description', async () => {
    const { rerender } = await render(
      <InlineMessage type="success" title="Saved" description="Ready to use." />,
    );

    expect(screen.getByText('Saved')).toBeTruthy();
    expect(screen.getByText('Ready to use.')).toBeTruthy();

    await rerender(<InlineMessage type="error" title="Not saved" />);

    expect(screen.getByText('Not saved')).toBeTruthy();
    expect(screen.queryByText('Ready to use.')).toBeNull();
  });
});
