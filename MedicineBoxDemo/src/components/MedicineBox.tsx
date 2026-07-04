import React, {forwardRef, memo, useCallback, useMemo} from 'react';
import {Pressable, View, type GestureResponderEvent} from 'react-native';

import Door from './Door';
import {
  getMedicineBoxProfile,
  type MedicineBoxVariant,
} from '../constants/medicineBoxProfiles';
import {useMedicineBoxDimensions} from '../hooks/useMedicineBoxDimensions';
import {useMedicineBoxImperativeHandle} from '../hooks/useMedicineBoxImperativeHandle';
import {useResolvedCompartments} from '../hooks/useResolvedCompartments';
import {medicineBoxStyles as styles} from '../styles/medicineBox';
import type {MedicineBoxProps, MedicineBoxRef} from '../types/medicineBox';
import {findCompartmentAtPoint} from '../utils/doorHitTest';

/**
 * Interactive medicine box with compartment doors that respond to shaped touch
 * targets derived from each door PNG's alpha channel.
 */
export const MedicineBox = memo(
  forwardRef<MedicineBoxRef, MedicineBoxProps>(function MedicineBox(
    {variant = 'seven', compartments, onCompartmentPress, maxWidth, maxHeight},
    ref,
  ) {
    const profile = useMemo(() => getMedicineBoxProfile(variant), [variant]);
    const {BaseSvg, designWidth, designHeight, aspectRatio, touchPriority} =
      profile;
    const {boxWidth, boxHeight} = useMedicineBoxDimensions({
      maxWidth,
      maxHeight,
      aspectRatio,
    });
    const resolvedCompartments = useResolvedCompartments(compartments, variant);
    const {registerDoorRef, toggleCompartmentAtPoint} =
      useMedicineBoxImperativeHandle(ref, resolvedCompartments);

    const pressHandlers = useMemo(() => {
      const handlers = new Map<number, () => void>();

      resolvedCompartments.forEach(({id}) => {
        handlers.set(id, () => onCompartmentPress?.(id));
      });

      return handlers;
    }, [onCompartmentPress, resolvedCompartments]);

    const canvasStyle = useMemo(
      () => ({width: boxWidth, height: boxHeight}),
      [boxWidth, boxHeight],
    );

    const getPressHandler = useCallback(
      (id: number) => pressHandlers.get(id) ?? (() => undefined),
      [pressHandlers],
    );

    const handleCanvasPress = useCallback(
      (event: GestureResponderEvent) => {
        const {locationX, locationY} = event.nativeEvent;
        const compartmentId = findCompartmentAtPoint(
          locationX,
          locationY,
          boxWidth,
          boxHeight,
          resolvedCompartments,
          touchPriority,
          designWidth,
          designHeight,
        );

        if (compartmentId == null) {
          return;
        }

        toggleCompartmentAtPoint(compartmentId);
      },
      [
        boxHeight,
        boxWidth,
        designHeight,
        designWidth,
        resolvedCompartments,
        toggleCompartmentAtPoint,
        touchPriority,
      ],
    );

    return (
      <Pressable
        style={[styles.container, canvasStyle]}
        onPress={handleCanvasPress}>
        <View style={[styles.baseWrap, canvasStyle]}>
          <BaseSvg
            width={boxWidth}
            height={boxHeight}
            style={[styles.baseShadow, canvasStyle]}
            pointerEvents="none"
          />
          <BaseSvg
            width={boxWidth}
            height={boxHeight}
            style={[styles.layer, canvasStyle]}
            pointerEvents="none"
          />
        </View>
        {resolvedCompartments.map(({id, definition}) => (
          <Door
            key={id}
            ref={doorRef => registerDoorRef(id, doorRef)}
            definition={definition}
            canvasWidth={boxWidth}
            canvasHeight={boxHeight}
            designWidth={designWidth}
            designHeight={designHeight}
            onPress={getPressHandler(id)}
          />
        ))}
      </Pressable>
    );
  }),
);

export default MedicineBox;

export type {MedicineBoxVariant};
