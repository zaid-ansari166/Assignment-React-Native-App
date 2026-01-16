import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import moment from 'moment';

const { height } = Dimensions.get('window');

const TimePicker = ({ selectedTime, onTimeSelect, onClose }) => {
  const [selectedHour, setSelectedHour] = useState(
    moment(selectedTime, 'HH:mm').format('HH')
  );
  const [selectedMinute, setSelectedMinute] = useState(
    moment(selectedTime, 'HH:mm').format('mm')
  );

  const hours = Array.from({ length: 24 }, (_, i) =>
    i.toString().padStart(2, '0')
  );

  const minutes = Array.from({ length: 60 }, (_, i) =>
    i.toString().padStart(2, '0')
  );

  const handleConfirm = () => {
    const time = `${selectedHour}:${selectedMinute}`;
    onTimeSelect(time);
    onClose();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Select Time</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.pickerContainer}>
        <View style={styles.pickerColumn}>
          <Text style={styles.columnLabel}>Hour</Text>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {hours.map((hour) => (
              <TouchableOpacity
                key={hour}
                style={[
                  styles.timeItem,
                  selectedHour === hour && styles.selectedTimeItem,
                ]}
                onPress={() => setSelectedHour(hour)}
              >
                <Text
                  style={[
                    styles.timeText,
                    selectedHour === hour && styles.selectedTimeText,
                  ]}
                >
                  {hour}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <Text style={styles.separator}>:</Text>

        <View style={styles.pickerColumn}>
          <Text style={styles.columnLabel}>Minute</Text>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {minutes.map((minute) => (
              <TouchableOpacity
                key={minute}
                style={[
                  styles.timeItem,
                  selectedMinute === minute && styles.selectedTimeItem,
                ]}
                onPress={() => setSelectedMinute(minute)}
              >
                <Text
                  style={[
                    styles.timeText,
                    selectedMinute === minute && styles.selectedTimeText,
                  ]}
                >
                  {minute}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>

      <View style={styles.previewContainer}>
        <Text style={styles.previewLabel}>Selected Time:</Text>
        <Text style={styles.previewTime}>
          {selectedHour}:{selectedMinute}
        </Text>
      </View>

      <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
        <Text style={styles.confirmButtonText}>Confirm</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    maxHeight: height * 0.75,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  closeButtonText: {
    color: '#ff3b30',
    fontSize: 15,
    fontWeight: '600',
  },
  pickerContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginVertical: 12,
    height: height * 0.3,
  },
  pickerColumn: {
    flex: 1,
    alignItems: 'center',
  },
  columnLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  scrollView: {
    maxHeight: height * 0.25,
    width: '100%',
  },
  scrollContent: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  timeItem: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginVertical: 3,
    borderRadius: 8,
    minWidth: 70,
    alignItems: 'center',
  },
  selectedTimeItem: {
    backgroundColor: '#007AFF',
  },
  timeText: {
    fontSize: 16,
    color: '#333',
  },
  selectedTimeText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  separator: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 12,
    paddingTop: 24,
  },
  previewContainer: {
    alignItems: 'center',
    marginVertical: 12,
    padding: 14,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  previewLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  previewTime: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  confirmButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default TimePicker;
