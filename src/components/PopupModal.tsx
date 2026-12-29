import { Modal } from 'react-native';

import { useBackdropBlur } from '@/contexts/BackdropContext';
import { useIsMotionReduced } from '@/contexts/MotionContext';

import PopupCard from '@/components/PopupCard';

import type { PopupModalProps } from '@/components/PopupModal.type';

/**
 * Glass popup above the blurred app, to confirm something or tell the rider about it. Each type
 * has its own illustration and colour.
 */
const PopupModal = ({ isVisible, onClose, ...card }: PopupModalProps) => {
  const isReduced = useIsMotionReduced();

  useBackdropBlur(isVisible);

  return (
    <Modal
      visible={isVisible}
      transparent
      statusBarTranslucent
      navigationBarTranslucent
      animationType={isReduced ? 'none' : 'fade'}
      onRequestClose={onClose}
    >
      <PopupCard {...card} onClose={onClose} />
    </Modal>
  );
};

export default PopupModal;
