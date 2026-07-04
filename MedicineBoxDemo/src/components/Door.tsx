import React, {forwardRef, memo, useImperativeHandle, useMemo} from 'react';
import {Image, View} from 'react-native';

import {useDoorState} from '../hooks/useDoorState';
import {doorStyles as styles} from '../styles/door';
import type {DoorProps, DoorRef} from '../types/door';
import {resolveDoorImageSource} from '../utils/resolveDoorImage';
import {scaleDoorBounds} from '../utils/scaleBounds';

/**
 * Visual door layer only — touch routing is handled at the MedicineBox level
 * using PNG alpha masks so taps follow the door silhouette.
 */
const Door = memo(
  forwardRef<DoorRef, DoorProps>(function Door(
    {
      definition,
      canvasWidth,
      canvasHeight,
      designWidth,
      designHeight,
      onPress,
      onOpenChange,
    },
    ref,
  ) {
    const {bounds} = definition;

    const scaledBounds = useMemo(
      () =>
        scaleDoorBounds(
          bounds,
          canvasWidth,
          canvasHeight,
          designWidth,
          designHeight,
        ),
      [bounds, canvasWidth, canvasHeight, designWidth, designHeight],
    );

    const {left, top, width, height} = scaledBounds;

    const {handlePress, open, close, isOpen} = useDoorState({
      onToggle: onPress,
      onOpenChange,
    });

    const doorImageSource = useMemo(
      () => resolveDoorImageSource(definition, isOpen),
      [definition, isOpen],
    );

    useImperativeHandle(
      ref,
      () => ({open, close, toggle: handlePress}),
      [open, close, handlePress],
    );

    return (
      <View
        style={[styles.layer, {width: canvasWidth, height: canvasHeight}]}
        pointerEvents="none">
        <View style={[styles.doorViewport, {left, top, width, height}]}>
          <View style={[styles.doorSurface, {width, height}]}>
            <Image
              source={doorImageSource}
              style={styles.doorImage}
              resizeMode="stretch"
            />
          </View>
        </View>
      </View>
    );
  }),
);

export default Door;
