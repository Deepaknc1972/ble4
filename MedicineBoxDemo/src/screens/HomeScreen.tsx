import React, {useCallback, useRef, useState} from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  View,
  useWindowDimensions,
} from 'react-native';

import {useMedicineBoxController} from '../hooks/useMedicineBoxController';
import {homeScreenStyles as styles} from '../styles/homeScreen';
import DeviceScreenPage from './DeviceScreenPage';

const DEVICE_PAGES = [
  {title: 'Device 1', variant: 'seven' as const},
  {title: 'Device 2', variant: 'four' as const},
];

/** Swipeable home screen — one medicine box per connected device. */
export function HomeScreen(): React.JSX.Element {
  const {width: pageWidth} = useWindowDimensions();
  const [activePage, setActivePage] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const device1 = useMedicineBoxController();
  const device2 = useMedicineBoxController();

  const deviceRefs = [device1.medicineBoxRef, device2.medicineBoxRef];

  const handleScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const nextPage = Math.round(event.nativeEvent.contentOffset.x / pageWidth);
      setActivePage(nextPage);
    },
    [pageWidth],
  );

  return (
    <View style={styles.screen}>
      <View style={styles.pageIndicator}>
        {DEVICE_PAGES.map(({title}, index) => (
          <View
            key={title}
            style={[
              styles.pageDot,
              index === activePage && styles.pageDotActive,
            ]}
          />
        ))}
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        scrollEventThrottle={16}
        style={styles.pager}>
        {DEVICE_PAGES.map(({title, variant}, index) => (
          <DeviceScreenPage
            key={title}
            title={title}
            variant={variant}
            pageWidth={pageWidth}
            medicineBoxRef={deviceRefs[index]}
          />
        ))}
      </ScrollView>
    </View>
  );
}

export default HomeScreen;
