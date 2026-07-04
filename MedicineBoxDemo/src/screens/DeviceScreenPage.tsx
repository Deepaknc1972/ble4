import React, {useCallback, useMemo, useState} from 'react';
import {Text, View, type LayoutChangeEvent} from 'react-native';

import {MedicineBox} from '../components';
import {
  getMedicineBoxProfile,
  type MedicineBoxVariant,
} from '../constants/medicineBoxProfiles';
import {homeScreenStyles as styles} from '../styles/homeScreen';
import type {MedicineBoxRef} from '../types/medicineBox';

interface DeviceScreenPageProps {
  title: string;
  pageWidth: number;
  variant: MedicineBoxVariant;
  medicineBoxRef: React.RefObject<MedicineBoxRef>;
}

export function DeviceScreenPage({
  title,
  pageWidth,
  variant,
  medicineBoxRef,
}: DeviceScreenPageProps): React.JSX.Element {
  const profile = useMemo(() => getMedicineBoxProfile(variant), [variant]);
  const [boxAreaSize, setBoxAreaSize] = useState<{
    width?: number;
    height?: number;
  }>();

  const handleBoxAreaLayout = useCallback((event: LayoutChangeEvent) => {
    const {width, height} = event.nativeEvent.layout;
    setBoxAreaSize({width, height});
  }, []);

  const handleCompartmentPress = useCallback(
    (id: number) => {
      console.log(`${title} compartment pressed: ${id}`);
    },
    [title],
  );

  return (
    <View style={[styles.devicePage, {width: pageWidth}]}>
      <Text style={styles.deviceTitle}>{title}</Text>
      <Text style={styles.deviceSubtitle}>{profile.label}</Text>
      <View style={styles.boxArea} onLayout={handleBoxAreaLayout}>
        <MedicineBox
          ref={medicineBoxRef}
          variant={variant}
          maxWidth={boxAreaSize?.width}
          maxHeight={boxAreaSize?.height}
          compartments={[...profile.defaultCompartments]}
          onCompartmentPress={handleCompartmentPress}
        />
      </View>
    </View>
  );
}

export default DeviceScreenPage;
