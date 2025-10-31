import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import ScheduleCard from '../components/schedule/ScheduleCard';
import Calendar from '../components/global/calender';
import ErrorClass from '../components/ErrorClass';

interface MyScheduledProps {
  navigation?: any;
  onBack?: () => void;
}

const MyScheduled: React.FC<MyScheduledProps> = ({ navigation, onBack }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showError, setShowError] = useState(false);
  const [errorStatus, setErrorStatus] = useState<'starts_soon' | 'ended'>('starts_soon');
  const [selectedSchedule, setSelectedSchedule] = useState<any>(null);
  const [timeRemaining, setTimeRemaining] = useState<string>('');
  const insets = useSafeAreaInsets();

  // Static image for all schedule cards
  const staticScheduleImage = require('../assets/chedule.png');

  // Sample schedule data with dates and actual times for status calculation
  const allSchedules = [
    {
      id: '1',
      date: new Date(2025, 9, 23), // Oct 23, 2025
      facultyName: 'Dr. John Smith',
      className: 'Mathematics Advanced',
      price: '$50',
      timing: '10:00 AM - 11:00 AM',
      startTime: new Date(2025, 9, 23, 10, 0), // Oct 23, 2025, 10:00 AM
      endTime: new Date(2025, 9, 23, 11, 0),   // Oct 23, 2025, 11:00 AM
    },
    {
      id: '2',
      date: new Date(2025, 9, 23), // Oct 23, 2025
      facultyName: 'Prof. Sarah Johnson',
      className: 'Physics Fundamentals',
      price: '$45',
      timing: '2:00 PM - 3:00 PM',
      startTime: new Date(2025, 9, 23, 14, 0), // Oct 23, 2025, 2:00 PM
      endTime: new Date(2025, 9, 23, 15, 0),   // Oct 23, 2025, 3:00 PM
    },
    {
      id: '3',
      date: new Date(2025, 9, 23), // Oct 23, 2025
      facultyName: 'Dr. Michael Brown',
      className: 'Chemistry Lab',
      price: '$60',
      timing: '4:00 PM - 5:30 PM',
      startTime: new Date(2025, 9, 23, 16, 0), // Oct 23, 2025, 4:00 PM
      endTime: new Date(2025, 9, 23, 17, 30),  // Oct 23, 2025, 5:30 PM
    },
    {
      id: '4',
      date: new Date(2025, 9, 22), // Oct 22, 2025
      facultyName: 'Prof. Emily Davis',
      className: 'Biology Basics',
      price: '$40',
      timing: '6:00 PM - 7:00 PM',
      startTime: new Date(2025, 9, 22, 18, 0), // Oct 22, 2025, 6:00 PM
      endTime: new Date(2025, 9, 22, 19, 0),   // Oct 22, 2025, 7:00 PM
    },
    {
      id: '5',
      date: new Date(2025, 9, 25), // Oct 25, 2025
      facultyName: 'Dr. Robert Wilson',
      className: 'English Literature',
      price: '$35',
      timing: '8:00 PM - 9:00 PM',
      startTime: new Date(2025, 9, 25, 20, 0), // Oct 25, 2025, 8:00 PM
      endTime: new Date(2025, 9, 25, 21, 0),   // Oct 25, 2025, 9:00 PM
    },
    {
      id: '6',
      date: new Date(2025, 9, 24), // Oct 24, 2025
      facultyName: 'Prof. Lisa Anderson',
      className: 'History Modern',
      price: '$55',
      timing: '9:00 AM - 10:30 AM',
      startTime: new Date(2025, 9, 24, 9, 0),  // Oct 24, 2025, 9:00 AM
      endTime: new Date(2025, 9, 24, 10, 30),  // Oct 24, 2025, 10:30 AM
    },
    {
      id: '7',
      date: new Date(2025, 9, 31), // Oct 31, 2025
      facultyName: 'Prof. Lisa Anderson',
      className: 'History Modern',
      price: '$55',
      timing: '9:00 AM - 10:30 AM',
      startTime: new Date(2025, 9, 31, 9, 0),  // Oct 31, 2025, 9:00 AM
      endTime: new Date(2025, 9, 31, 10, 30),  // Oct 31, 2025, 10:30 AM
    },
  ];

  // Filter schedules based on selected date
  const filteredSchedules = allSchedules.filter(schedule => {
    return schedule.date.toDateString() === selectedDate.toDateString();
  });

  // Calculate time remaining for future classes
  const calculateTimeRemaining = (startTime: Date) => {
    const now = new Date();
    const difference = startTime.getTime() - now.getTime();
    
    if (difference <= 0) return '';

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    if (days > 0) {
      return `${days}d ${hours}h ${minutes}m ${seconds}s`;
    } else if (hours > 0) {
      return `${hours}h ${minutes}m ${seconds}s`;
    } else {
      return `${minutes}m ${seconds}s`;
    }
  };

  const handleJoinCall = (scheduleId: string) => {
    const schedule = allSchedules.find(s => s.id === scheduleId);
    console.log('Joining call for:', schedule?.className);
    
    if (schedule) {
      setSelectedSchedule(schedule);
      
      // Determine status based on current time and schedule timing
      const now = new Date();
      if (now < schedule.startTime) {
        setErrorStatus('starts_soon');
        // Calculate initial time remaining
        setTimeRemaining(calculateTimeRemaining(schedule.startTime));
      } else if (now > schedule.endTime) {
        setErrorStatus('ended');
        setTimeRemaining('');
      } else {
        // If current time is between start and end time, show as active (you can modify this)
        setErrorStatus('starts_soon');
        setTimeRemaining('Class is in progress');
      }
      
      setShowError(true);
    }
  };

  // Update time remaining every second for future classes
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (showError && selectedSchedule && errorStatus === 'starts_soon') {
      interval = setInterval(() => {
        setTimeRemaining(calculateTimeRemaining(selectedSchedule.startTime));
      }, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [showError, selectedSchedule, errorStatus]);

  // If error page is shown, render only the ErrorClass component
  if (showError && selectedSchedule) {
    return (
      <ErrorClass
        visible={showError}
        onClose={() => setShowError(false)}
        status={errorStatus}
        schedule={selectedSchedule}
        timeRemaining={timeRemaining}
        scheduleImage={staticScheduleImage}
      />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#16423C" />
      
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
          <TouchableOpacity onPress={onBack || (() => navigation?.goBack())} style={styles.backButton}>
            <MaterialIcons name="keyboard-arrow-left" size={24} color="#FFFFFF" />
            <Text style={styles.backText}>My Scheduled</Text>
          </TouchableOpacity>
          <View style={styles.headerPlaceholder} />
        </View>

        <ScrollView 
          style={styles.scrollView} 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Calendar Section */}
          <View style={styles.calendarContainer}>
            <Calendar
              onDateSelect={setSelectedDate}
            />
          </View>

          {/* Schedule Cards Section */}
          <View style={styles.schedulesContainer}>
            <Text style={styles.sectionTitle}>
              {selectedDate.toDateString() === new Date().toDateString() 
                ? "Today's Schedule" 
                : `Schedule for ${selectedDate.toLocaleDateString()}`}
            </Text>
            
            {filteredSchedules.length > 0 ? (
              filteredSchedules.map((schedule) => (
                <ScheduleCard
                  key={schedule.id}
                  scheduleImage={staticScheduleImage}
                  facultyName={schedule.facultyName}
                  className={schedule.className}
                  price={schedule.price}
                  timing={schedule.timing}
                  classDate={schedule.date}
                  onJoinCall={() => handleJoinCall(schedule.id)}
                />
              ))
            ) : (
              <View style={styles.noScheduleContainer}>
                <Text style={styles.noScheduleText}>No schedules for this date</Text>
              </View>
            )}

          </View>
        </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: '#16423C',
    borderRadius: 18,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 4,
  },
  backText: {
    fontSize: 16,
    color: '#FFFFFF',
    marginLeft: 0,
  },
  headerPlaceholder: {
    width: 24,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 80,
  },
  calendarContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  schedulesContainer: {
    paddingHorizontal: 25,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 15,
  },
  noScheduleContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noScheduleText: {
    fontSize: 16,
    color: '#999999',
    textAlign: 'center',
  },
});

export default MyScheduled;