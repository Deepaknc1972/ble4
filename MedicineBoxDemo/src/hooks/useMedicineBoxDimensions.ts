import {useMemo} from 'react';
import {useWindowDimensions} from 'react-native';

import {SCREEN_PADDING} from '../constants/layout';

export interface UseMedicineBoxDimensionsOptions {
  maxWidth?: number;
  maxHeight?: number;
  screenPadding?: number;
  aspectRatio: number;
}

/**
 * Computes responsive medicine-box width/height while preserving design aspect ratio.
 * Fills the available area minus {@link SCREEN_PADDING} on each edge.
 */
export function useMedicineBoxDimensions({
  maxWidth: maxWidthOverride,
  maxHeight: maxHeightOverride,
  screenPadding = SCREEN_PADDING,
  aspectRatio,
}: UseMedicineBoxDimensionsOptions) {
  const {width: screenWidth, height: screenHeight} = useWindowDimensions();

  return useMemo(() => {
    const availableWidth =
      (maxWidthOverride ?? screenWidth) - screenPadding * 2;
    const availableHeight =
      (maxHeightOverride ?? screenHeight) - screenPadding * 2;

    let boxHeight = availableHeight;
    let boxWidth = boxHeight * aspectRatio;

    if (boxWidth > availableWidth) {
      boxWidth = availableWidth;
      boxHeight = boxWidth / aspectRatio;
    }

    return {boxWidth, boxHeight};
  }, [
    aspectRatio,
    maxHeightOverride,
    maxWidthOverride,
    screenHeight,
    screenPadding,
    screenWidth,
  ]);
}
