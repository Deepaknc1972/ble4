import React, {memo, useMemo} from 'react';
import {Text, View} from 'react-native';

import {BLE_COMPARTMENTS_PER_ROW} from '../constants/layout';
import {bleSimulatorStyles as styles} from '../styles/bleSimulator';
import type {BleSimulatorPanelProps} from '../types/ble';
import {
  chunkArray,
  formatBleCommandLabel,
} from '../utils/compartmentRegistry';
import SimulatorButton from './SimulatorButton';

/**
 * Development-only panel that simulates incoming BLE compartment commands.
 *
 * Button rows are generated from `compartmentIds` so adding compartments 5–7
 * only requires updating the id list — no panel code changes.
 */
export const BleSimulatorPanel = memo(function BleSimulatorPanel({
  compartmentIds,
  onOpenAll,
  onCloseAll,
  onOpenCompartment,
  onCloseCompartment,
}: BleSimulatorPanelProps) {
  const compartmentRows = useMemo(
    () => chunkArray(compartmentIds, BLE_COMPARTMENTS_PER_ROW),
    [compartmentIds],
  );

  return (
    <View style={styles.panel}>
      <Text style={styles.title}>BLE Simulator</Text>

      {/* Global commands */}
      <View style={styles.row}>
        <SimulatorButton label="Open All" onPress={onOpenAll} variant="primary" />
        <SimulatorButton label="Close All" onPress={onCloseAll} variant="primary" />
      </View>

      {/* Per-compartment O/C commands — auto-generated for N compartments */}
      {compartmentRows.map(rowIds => (
        <View key={rowIds.join('-')} style={styles.row}>
          {rowIds.flatMap(id => [
            <SimulatorButton
              key={`${id}-open`}
              label={formatBleCommandLabel(id, 'open')}
              onPress={() => onOpenCompartment(id)}
            />,
            <SimulatorButton
              key={`${id}-close`}
              label={formatBleCommandLabel(id, 'close')}
              onPress={() => onCloseCompartment(id)}
            />,
          ])}
        </View>
      ))}
    </View>
  );
});

export default BleSimulatorPanel;
