import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import moment from 'moment';

const { width } = Dimensions.get('window');
const CALENDAR_WIDTH = width - 48;
const DAY_WIDTH = CALENDAR_WIDTH / 7;

const CustomCalendar = ({ selectedDate, onDateSelect, onClose }) => {
  const [currentMonth, setCurrentMonth] = useState(moment(selectedDate));

  const months = useMemo(() => {
    const monthsArray = [];
    for (let i = 0; i < 6; i++) {
      monthsArray.push(moment(currentMonth).add(i, 'months'));
    }
    return monthsArray;
  }, [currentMonth]);

  const getDaysInMonth = (month) => {
    const startOfMonth = month.clone().startOf('month');
    const endOfMonth = month.clone().endOf('month');
    const startDate = startOfMonth.clone().startOf('week');
    const endDate = endOfMonth.clone().endOf('week');

    const days = [];
    let day = startDate.clone();

    while (day.isSameOrBefore(endDate)) {
      days.push(day.clone());
      day.add(1, 'day');
    }

    return days;
  };

  const isToday = (date) => {
    return date.isSame(moment(), 'day');
  };

  const isSelected = (date) => {
    return date.isSame(moment(selectedDate), 'day');
  };

  const isPastDate = (date) => {
    return date.isBefore(moment(), 'day');
  };

  const handleDatePress = (date) => {
    if (!isPastDate(date)) {
      onDateSelect(date.format('YYYY-MM-DD'));
      onClose();
    }
  };

  const handlePreviousMonth = () => {
    setCurrentMonth(currentMonth.clone().subtract(1, 'month'));
  };

  const handleNextMonth = () => {
    setCurrentMonth(currentMonth.clone().add(1, 'month'));
  };

  const renderWeekDays = () => {
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return (
      <View style={styles.weekDaysContainer}>
        {weekDays.map((day) => (
          <View key={day} style={styles.weekDayCell}>
            <Text style={styles.weekDayText}>{day}</Text>
          </View>
        ))}
      </View>
    );
  };

  const renderMonth = (month) => {
    const days = getDaysInMonth(month);
    const weeks = [];

    for (let i = 0; i < days.length; i += 7) {
      weeks.push(days.slice(i, i + 7));
    }

    return (
      <View key={month.format('YYYY-MM')} style={styles.monthContainer}>
        <Text style={styles.monthTitle}>{month.format('MMMM YYYY')}</Text>
        {renderWeekDays()}
        <View style={styles.daysContainer}>
          {weeks.map((week, weekIndex) => (
            <View key={weekIndex} style={styles.weekRow}>
              {week.map((day) => {
                const isCurrentMonth = day.month() === month.month();
                const dayIsToday = isToday(day);
                const dayIsSelected = isSelected(day);
                const dayIsPast = isPastDate(day);

                return (
                  <TouchableOpacity
                    key={day.format('YYYY-MM-DD')}
                    style={[
                      styles.dayCell,
                      dayIsSelected && styles.selectedDay,
                      dayIsToday && !dayIsSelected && styles.todayDay,
                    ]}
                    onPress={() => handleDatePress(day)}
                    disabled={dayIsPast || !isCurrentMonth}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        !isCurrentMonth && styles.otherMonthDay,
                        dayIsPast && styles.pastDay,
                        dayIsSelected && styles.selectedDayText,
                        dayIsToday && !dayIsSelected && styles.todayDayText,
                      ]}
                    >
                      {day.format('D')}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Select Date</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.navigationContainer}>
        <TouchableOpacity onPress={handlePreviousMonth} style={styles.navButton}>
          <Text style={styles.navButtonText}>Previous</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleNextMonth} style={styles.navButton}>
          <Text style={styles.navButtonText}>Next</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={true}>
        {months.map((month) => renderMonth(month))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 8,
  },
  closeButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  navButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  navButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  scrollView: {
    maxHeight: 500,
  },
  monthContainer: {
    marginBottom: 24,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    textAlign: 'center',
  },
  weekDaysContainer: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  weekDayCell: {
    width: DAY_WIDTH,
    alignItems: 'center',
    paddingVertical: 8,
  },
  weekDayText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  daysContainer: {
    backgroundColor: '#fff',
  },
  weekRow: {
    flexDirection: 'row',
  },
  dayCell: {
    width: DAY_WIDTH,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  dayText: {
    fontSize: 14,
    color: '#333',
  },
  otherMonthDay: {
    color: '#ccc',
  },
  pastDay: {
    color: '#ccc',
  },
  selectedDay: {
    backgroundColor: '#007AFF',
  },
  selectedDayText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  todayDay: {
    backgroundColor: '#e6f2ff',
  },
  todayDayText: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
});

export default CustomCalendar;
