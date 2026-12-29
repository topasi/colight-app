import type { PopupType } from '@/constants/popup.type';

export type PopupArtProps = {
  type: PopupType;
};

export type PopupShapeProps = {
  /** Fill reference of the shaded body gradient. */
  body: string;
  /** Fill reference of the paper gradient. */
  paper: string;
  /** Darkest shade, for marks on paper and undersides. */
  deep: string;
  light: string;
};
