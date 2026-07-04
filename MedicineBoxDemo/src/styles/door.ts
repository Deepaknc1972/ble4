import {StyleSheet} from 'react-native';

export const doorStyles = StyleSheet.create({
  layer: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  doorViewport: {
    position: 'absolute',
    overflow: 'hidden',
  },
  doorSurface: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  doorImage: {
    width: '100%',
    height: '100%',
  },
});
