import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const FAQComponent: React.FC = () => {
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const faqData: FAQItem[] = [
    {
      id: 1,
      question: "How do I download books?",
      answer: "You can download books by clicking the download button on any book detail page. Make sure you have enough storage space on your device."
    },
    {
      id: 2,
      question: "Can I read books offline?",
      answer: "Yes, once you download a book, you can read it offline without an internet connection. Your reading progress will be saved locally."
    },
    {
      id: 3,
      question: "How do I save books to my library?",
      answer: "Click the 'Saved' button on any book to add it to your personal library. You can access saved books from your profile."
    },
    {
      id: 4,
      question: "Is there a limit to how many books I can download?",
      answer: "There's no limit to the number of books you can download, but it depends on your device's available storage space."
    },
    {
      id: 5,
      question: "How do I search for specific books?",
      answer: "Use the search bar at the top of the library page. You can search by book title, author name, or keywords from the description."
    },
    {
      id: 6,
      question: "Can I share books with friends?",
      answer: "You can share book recommendations, but the actual book files cannot be shared due to copyright restrictions."
    },
    {
      id: 7,
      question: "How do I update my reading preferences?",
      answer: "Go to your profile settings and update your preferred genres, authors, and reading topics to get better recommendations."
    },
    {
      id: 8,
      question: "What formats are supported?",
      answer: "We support PDF, EPUB, and MOBI formats. Most books are available in multiple formats for your convenience."
    }
  ];

  const toggleExpanded = (id: number) => {
    setExpandedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const renderFAQItem = (item: FAQItem) => {
    const isExpanded = expandedItems.includes(item.id);
    
    return (
      <View key={item.id} style={styles.faqItem}>
        <TouchableOpacity 
          style={styles.questionContainer}
          onPress={() => toggleExpanded(item.id)}
        >
          <Text style={styles.questionText}>{item.question}</Text>
          <View style={styles.toggleButton}>
            <Text style={styles.toggleIcon}>{isExpanded ? '−' : '+'}</Text>
          </View>
        </TouchableOpacity>
        
        {isExpanded && (
          <View style={styles.answerContainer}>
            <Text style={styles.answerText}>{item.answer}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Frequently Asked Questions</Text>
      <Text style={styles.subtitle}>Everything you need to know about the product and billing.</Text>
      {faqData.map(renderFAQItem)}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 30,
    paddingHorizontal:20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 20,
    paddingHorizontal: 10,
    paddingBottom: 50,
    paddingTop: 50,
  },
  faqItem: {
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  questionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  questionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    marginRight: 12,
  },
  toggleButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#01004C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  toggleIcon: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#01004C',
  },
  answerContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  answerText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginTop: 12,
  },
});

export default FAQComponent;