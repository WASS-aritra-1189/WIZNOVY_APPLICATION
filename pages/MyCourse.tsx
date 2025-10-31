import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import InfoCard from '../components/InfoCard';
import CourseCard from '../components/CourseCard';

interface MyCourseProps {
  navigation: any;
}

const MyCourse: React.FC<MyCourseProps> = ({ navigation }) => {
  const [showCourses, setShowCourses] = useState(false);
  const insets = useSafeAreaInsets();

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleShowCourses = () => {
    setShowCourses(true);
  };

  const courses = [
    { id: 1, image: require('../assets/coursemenu.png'), title: 'React Native Fundamentals', description: 'Learn the basics of React Native development with hands-on projects.', duration: '8 weeks', language: 'English', price: '$99', totalVideos: '45 videos', rating: '4.8' },
    { id: 2, image: require('../assets/coursemenu.png'), title: 'JavaScript Mastery', description: 'Master JavaScript concepts from beginner to advanced level.', duration: '6 weeks', language: 'English', price: '$79', totalVideos: '38 videos', rating: '4.6' },
    { id: 3, image: require('../assets/coursemenu.png'), title: 'Node.js Backend', description: 'Build scalable backend applications with Node.js and Express.', duration: '10 weeks', language: 'English', price: '$129', totalVideos: '52 videos', rating: '4.7' },
    { id: 4, image: require('../assets/coursemenu.png'), title: 'Python Programming', description: 'Complete Python course from basics to advanced concepts.', duration: '12 weeks', language: 'English', price: '$89', totalVideos: '60 videos', rating: '4.9' },
    { id: 5, image: require('../assets/coursemenu.png'), title: 'Web Development', description: 'Full-stack web development with HTML, CSS, and JavaScript.', duration: '14 weeks', language: 'English', price: '$149', totalVideos: '75 videos', rating: '4.5' },
    { id: 6, image: require('../assets/coursemenu.png'), title: 'Data Science', description: 'Learn data analysis, visualization, and machine learning.', duration: '16 weeks', language: 'English', price: '$199', totalVideos: '80 videos', rating: '4.8' },
    { id: 7, image: require('../assets/coursemenu.png'), title: 'Mobile App Design', description: 'UI/UX design principles for mobile applications.', duration: '7 weeks', language: 'English', price: '$69', totalVideos: '35 videos', rating: '4.4' },
    { id: 8, image: require('../assets/coursemenu.png'), title: 'Database Management', description: 'SQL and NoSQL database design and optimization.', duration: '9 weeks', language: 'English', price: '$109', totalVideos: '48 videos', rating: '4.6' },
    { id: 9, image: require('../assets/coursemenu.png'), title: 'Cloud Computing', description: 'AWS, Azure, and Google Cloud platform fundamentals.', duration: '11 weeks', language: 'English', price: '$159', totalVideos: '55 videos', rating: '4.7' },
    { id: 10, image: require('../assets/coursemenu.png'), title: 'Cybersecurity', description: 'Network security, ethical hacking, and data protection.', duration: '13 weeks', language: 'English', price: '$179', totalVideos: '65 videos', rating: '4.9' },
    { id: 11, image: require('../assets/coursemenu.png'), title: 'Machine Learning', description: 'AI and ML algorithms with practical implementations.', duration: '15 weeks', language: 'English', price: '$219', totalVideos: '85 videos', rating: '4.8' },
    { id: 12, image: require('../assets/coursemenu.png'), title: 'DevOps Engineering', description: 'CI/CD, containerization, and infrastructure automation.', duration: '12 weeks', language: 'English', price: '$189', totalVideos: '70 videos', rating: '4.5' },
    { id: 13, image: require('../assets/coursemenu.png'), title: 'Blockchain Development', description: 'Smart contracts and decentralized application development.', duration: '10 weeks', language: 'English', price: '$249', totalVideos: '50 videos', rating: '4.6' },
    { id: 14, image: require('../assets/coursemenu.png'), title: 'Game Development', description: 'Create games using Unity and C# programming.', duration: '14 weeks', language: 'English', price: '$169', totalVideos: '78 videos', rating: '4.7' },
    { id: 15, image: require('../assets/coursemenu.png'), title: 'Digital Marketing', description: 'SEO, social media marketing, and online advertising.', duration: '8 weeks', language: 'English', price: '$99', totalVideos: '42 videos', rating: '4.4' }
  ];

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#16423C" />
      
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <MaterialIcons name="keyboard-arrow-left" size={24} color="#ffffffff" />
          <Text style={styles.backText}>My Courses</Text>
        </TouchableOpacity>
        <View style={styles.headerPlaceholder} />
      </View>

      {/* Content */}
      <View style={[styles.content, showCourses && styles.contentWithCourses]}>
        {showCourses ? (
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            {courses.map((course) => (
              <TouchableOpacity key={course.id} style={styles.courseWrapper} onPress={() => navigation.navigate('CourseDetails', { course })} activeOpacity={1}>
                <CourseCard
                  image={course.image}
                  title={course.title}
                  description={course.description}
                  duration={course.duration}
                  language={course.language}
                  price={course.price}
                  totalVideos={course.totalVideos}
                  rating={course.rating}
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        ) : (
          <InfoCard
            image={require('../assets/gotodashboard.png')}
            title="No Course Found!"
            description="Please read the terms carefully before accepting. Review the permissions requested by the app."
            buttonTitle="Show coursers"
            onButtonPress={handleShowCourses}
            buttonColor="#16423C"
          />
        )}
      </View>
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
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    backgroundColor:'#16423C',
    borderBottomRightRadius:20,
    borderBottomLeftRadius:20,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingLeft: 0,
    paddingRight: 4,
  },
  backText: {
    fontSize: 16,
    color: '#ffffffff',
    marginLeft: 0,
  },
  headerPlaceholder: {
    width: 32,
  },
  content: {
    flex: 1,
    paddingHorizontal: 15,
    paddingTop: 200,
    paddingBottom: 20,
    alignItems: 'center',
  },
  contentWithCourses: {
    paddingTop: 20,
    alignItems: 'stretch',
  },
  courseWrapper: {
    marginBottom: 12,
    marginHorizontal: 4,
  },
  scrollContent: {
    paddingTop: 10,
    paddingBottom: 30,
  },
});

export default MyCourse;