import { fireEvent, render, screen } from '@testing-library/react-native';

import PopupModal from '@/components/PopupModal';

import type { PopupType } from '@/constants/popup.type';

const TYPES: PopupType[] = ['delete', 'success', 'info', 'warning'];

describe('PopupModal', () => {
  it.each(TYPES)('shows a %s popup only while visible', async type => {
    const popup = { type, title: 'Title', confirmLabel: 'OK', onClose: jest.fn() };
    const { rerender } = await render(<PopupModal {...popup} isVisible={false} />);

    expect(screen.queryByText('Title')).toBeNull();

    await rerender(<PopupModal {...popup} isVisible />);

    expect(screen.getByText('Title')).toBeTruthy();
    expect(screen.getAllByRole('button')).toHaveLength(1);
  });

  it('confirms only with the main button, and closes every way', async () => {
    const handleConfirm = jest.fn();
    const handleClose = jest.fn();

    await render(
      <PopupModal
        type="delete"
        isVisible
        title="Delete?"
        confirmLabel="Yes"
        cancelLabel="No"
        onConfirm={handleConfirm}
        onClose={handleClose}
      />,
    );

    await fireEvent.press(screen.getByText('No'));
    await fireEvent.press(screen.getByTestId('popup-backdrop'));

    expect(handleClose).toHaveBeenCalledTimes(2);
    expect(handleConfirm).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByText('Yes'));

    expect(handleClose).toHaveBeenCalledTimes(3);
    expect(handleConfirm).toHaveBeenCalledTimes(1);
  });
});
