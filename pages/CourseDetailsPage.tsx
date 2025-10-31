import React from 'react';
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
import CourseCard from '../components/CourseCard';
import CourseDetailsCard from '../components/CourseDetailsCard';
import AuthorMessageCard from '../components/AuthorMessageCard';

interface CourseDetailsPageProps {
  navigation: any;
  route: any;
}

const CourseDetailsPage: React.FC<CourseDetailsPageProps> = ({ navigation, route }) => {
  const { course } = route.params;
  const insets = useSafeAreaInsets();

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleExploreCourse = () => {
    navigation.navigate('VideoDetailsPage', { course });
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#16423C" />
      
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <MaterialIcons name="keyboard-arrow-left" size={24} color="#ffffff" />
          <Text style={styles.backText}>{course.title}</Text>
        </TouchableOpacity>
        <View style={styles.headerPlaceholder} />
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.courseCardWrapper}>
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
        </View>
        
        <View style={styles.detailsCardWrapper}>
          <CourseDetailsCard
            image={course.image}
            authorName="John Doe"
            expertise="Expertise information on its origins, as well as a random Lipsum generator."
          />
        </View>
        
        <View style={styles.authorMessageWrapper}>
          <AuthorMessageCard />
        </View>
        
        <TouchableOpacity style={styles.exploreButton} onPress={handleExploreCourse}>
          <Text style={styles.exploreButtonText}>Explore The Course</Text>
        </TouchableOpacity>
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
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    flex: 1,
  },
  backText: {
    fontSize: 16,
    color: '#ffffff',
    marginLeft: 0,
    flex: 1,
  },
  headerPlaceholder: {
    width: 32,
  },
  content: {
    flex: 1,
    paddingHorizontal: 15,
  },
  scrollContent: {
    paddingTop: 20,
    paddingBottom: 50,
  },
  courseCardWrapper: {
    marginTop: 20,
    marginBottom: 16,
  },
  detailsCardWrapper: {
    marginBottom: 16,
  },
  authorMessageWrapper: {
    marginBottom: 20,
  },
  exploreButton: {
    backgroundColor: '#16423C',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
    marginBottom: 30,
  },
  exploreButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default CourseDetailsPage;