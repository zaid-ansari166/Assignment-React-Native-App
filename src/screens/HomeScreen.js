import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Modal,
  Alert,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { logout } from '../store/authSlice';
import {
  setSelectedDate,
  setSelectedTime,
  toggleCalendar,
  toggleTimePicker,
  hideCalendar,
  hideTimePicker,
} from '../store/datePickerSlice';
import { authService } from '../services/authService';
import CustomCalendar from '../components/CustomCalendar';
import TimePicker from '../components/TimePicker';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { selectedDate, selectedTime, isCalendarVisible, isTimePickerVisible } =
    useSelector((state) => state.datePicker);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await authService.logout();
            dispatch(logout());
          },
        },
      ],
      { cancelable: true }
    );
  };

  const handleDateSelect = (date) => {
    dispatch(setSelectedDate(date));
  };

  const handleTimeSelect = (time) => {
    dispatch(setSelectedTime(time));
  };

  const formatDate = (date) => {
    return moment(date).format('dddd, MMMM D, YYYY');
  };

  const formatTime = (time) => {
    return moment(time, 'HH:mm').format('h:mm A');
  };

  const getDisplayEmail = (email) => {
    if (!email) return 'N/A';
    if (email.length > 30) {
      return email.substring(0, 27) + '...';
    }
    return email;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Welcome Back!</Text>
          <Text style={styles.headerSubtitle} numberOfLines={1}>
            {getDisplayEmail(user?.email) || 'User'}
          </Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.cardTitle}>User Information</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email:</Text>
            <Text style={styles.infoValue} numberOfLines={2}>
              {user?.email || 'N/A'}
            </Text>
          </View>
          {user?.account?.firstName && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Name:</Text>
              <Text style={styles.infoValue}>
                {user.account.firstName} {user.account.lastName || ''}
              </Text>
            </View>
          )}
          {user?.mobileNo && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Phone:</Text>
              <Text style={styles.infoValue}>{user.mobileNo}</Text>
            </View>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Date & Time Picker</Text>

          <View style={styles.pickerSection}>
            <Text style={styles.pickerLabel}>Selected Date:</Text>
            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => dispatch(toggleCalendar())}
            >
              <Text style={styles.pickerButtonText} numberOfLines={2}>
                {formatDate(selectedDate)}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.pickerSection}>
            <Text style={styles.pickerLabel}>Selected Time:</Text>
            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => dispatch(toggleTimePicker())}
            >
              <Text style={styles.pickerButtonText}>{formatTime(selectedTime)}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.selectedDateTimeContainer}>
            <Text style={styles.selectedDateTimeLabel}>
              Your selected date and time:
            </Text>
            <Text style={styles.selectedDateTime} numberOfLines={2}>
              {formatDate(selectedDate)} at {formatTime(selectedTime)}
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>About This App</Text>
          <Text style={styles.aboutText}>
            This app demonstrates a custom calendar implementation using Moment.js
            with a 6-month view. You can select any future date and time using the
            custom pickers above.
          </Text>
        </View>
      </ScrollView>

      <Modal
        visible={isCalendarVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => dispatch(hideCalendar())}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <CustomCalendar
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
              onClose={() => dispatch(hideCalendar())}
            />
          </View>
        </View>
      </Modal>

      <Modal
        visible={isTimePickerVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => dispatch(hideTimePicker())}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TimePicker
              selectedTime={selectedTime}
              onTimeSelect={handleTimeSelect}
              onClose={() => dispatch(hideTimePicker())}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 16,
    paddingTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerContent: {
    flex: 1,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#fff',
    opacity: 0.9,
  },
  logoutButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 6,
  },
  logoutButtonText: {
    color: '#007AFF',
    fontSize: 13,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    width: 70,
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    flex: 1,
    flexWrap: 'wrap',
  },
  pickerSection: {
    marginBottom: 14,
  },
  pickerLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  pickerButton: {
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 14,
  },
  pickerButtonText: {
    fontSize: 15,
    color: '#333',
    textAlign: 'center',
  },
  selectedDateTimeContainer: {
    backgroundColor: '#e6f2ff',
    borderRadius: 8,
    padding: 14,
    marginTop: 8,
  },
  selectedDateTimeLabel: {
    fontSize: 11,
    color: '#666',
    marginBottom: 4,
  },
  selectedDateTime: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#007AFF',
    flexWrap: 'wrap',
  },
  aboutText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: width > 400 ? 400 : width - 40,
    maxWidth: '100%',
  },
});

export default HomeScreen;
