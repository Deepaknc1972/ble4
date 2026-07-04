import {StyleSheet} from 'react-native';

import {Colors} from '../constants/colors';

export const homeScreenStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  pager: {
    flex: 1,
  },
  devicePage: {
    flex: 1,
  },
  deviceTitle: {
    paddingTop: 8,
    paddingBottom: 2,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  deviceSubtitle: {
    paddingBottom: 4,
    fontSize: 12,
    fontWeight: '500',
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  pageIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingTop: 8,
    paddingBottom: 4,
  },
  pageDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
  },
  pageDotActive: {
    backgroundColor: Colors.primary,
    width: 20,
  },
  boxArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
