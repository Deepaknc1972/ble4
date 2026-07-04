import {StyleSheet} from 'react-native';

export const medicineBoxStyles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'visible',
  },
  baseWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  baseShadow: {
    position: 'absolute',
    top: 0,
    left: 0,
    opacity: 0.28,
    transform: [{translateX: 5}, {translateY: 10}],
  },
  layer: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
