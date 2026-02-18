import React, { useState } from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Room } from '../../types';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';

interface RoomSelectorProps {
  rooms: Room[];
  selectedRoom: string;
  onSelect: (roomName: string) => void;
}

/**
 * Dropdown room selector matching Figma design.
 * Shows selected room name with a chevron; tapping opens a modal list.
 */
const RoomSelector: React.FC<RoomSelectorProps> = ({ rooms, selectedRoom, onSelect }) => {
  const [open, setOpen] = useState(false);

  const handleSelect = (roomName: string) => {
    onSelect(roomName);
    setOpen(false);
  };

  return (
    <>
      {/* Trigger button */}
      <TouchableOpacity
        style={styles.trigger}
        onPress={() => setOpen(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.triggerText}>{selectedRoom}</Text>
        <Ionicons
          name={open ? 'chevron-up' : 'chevron-down'}
          size={18}
          color={Colors.textSecondary}
        />
      </TouchableOpacity>

      {/* Dropdown modal */}
      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setOpen(false)}
        >
          <View style={styles.dropdown}>
            <FlatList
              data={rooms}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.option,
                    item.name === selectedRoom && styles.optionSelected,
                  ]}
                  onPress={() => handleSelect(item.name)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      item.name === selectedRoom && styles.optionTextSelected,
                    ]}
                  >
                    {item.name}
                  </Text>
                  {item.name === selectedRoom && (
                    <Ionicons name="checkmark" size={16} color={Colors.primary} />
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    backgroundColor: Colors.white,
  },
  triggerText: {
    fontSize: Typography.size.base,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
  },
  overlay: {
    flex: 1,
    backgroundColor: Colors.backgroundOverlay,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  dropdown: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  optionSelected: {
    backgroundColor: Colors.primaryLight,
  },
  optionText: {
    fontSize: Typography.size.base,
    color: Colors.textPrimary,
    fontWeight: Typography.weight.regular,
  },
  optionTextSelected: {
    color: Colors.primary,
    fontWeight: Typography.weight.semibold,
  },
});

export default RoomSelector;
