import React, {memo} from 'react';
import {Pressable, Text} from 'react-native';

import {bleSimulatorStyles as styles} from '../styles/bleSimulator';

export interface SimulatorButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'default';
}

/** Reusable BLE simulator button — memoized to limit panel re-renders. */
export const SimulatorButton = memo(function SimulatorButton({
  label,
  onPress,
  variant = 'default',
}: SimulatorButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.button,
        isPrimary && styles.buttonPrimary,
        pressed && styles.buttonPressed,
      ]}>
      <Text
        style={[styles.buttonLabel, isPrimary && styles.buttonLabelPrimary]}>
        {label}
      </Text>
    </Pressable>
  );
});

export default SimulatorButton;
