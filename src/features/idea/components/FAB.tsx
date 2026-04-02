import React, { useState } from 'react';
import { 
  View, 
  TouchableOpacity, 
  StyleSheet, 
  Modal, 
  TextInput, 
  Text, 
  KeyboardAvoidingView, 
  Platform,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native';

interface FABProps {
  onSend: (spark: string) => void;
}

export const FAB: React.FC<FABProps> = ({ onSend }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [spark, setSpark] = useState('');

  const handleSend = () => {
    if (spark.trim()) {
      onSend(spark.trim());
      setSpark('');
      setModalVisible(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.fab}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.8}
        testID="fab-button"
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.modalOverlay}>
            <KeyboardAvoidingView 
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={styles.bottomSheet}
            >
              <View style={styles.sheetHeader}>
                <Text style={styles.sheetTitle}>New Idea Spark</Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Text style={styles.closeBtn}>✕</Text>
                </TouchableOpacity>
              </View>

              <TextInput
                style={styles.input}
                placeholder="Enter a dot... (e.g. drone delivery)"
                value={spark}
                onChangeText={setSpark}
                autoFocus={true}
                multiline={true}
                numberOfLines={3}
                blurOnSubmit={true}
                onSubmitEditing={handleSend}
                testID="spark-input"
              />

              <TouchableOpacity 
                style={[styles.sendBtn, !spark.trim() && styles.sendBtnDisabled]} 
                onPress={handleSend}
                disabled={!spark.trim()}
                testID="spark-submit"
              >
                <Text style={styles.sendBtnText}>Create Dot</Text>
              </TouchableOpacity>
            </KeyboardAvoidingView>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    right: 24,
  },
  fab: {
    backgroundColor: '#007AFF',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  fabIcon: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '300',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  bottomSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    minHeight: 250,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  closeBtn: {
    fontSize: 24,
    color: '#8E8E93',
    padding: 4,
  },
  input: {
    fontSize: 18,
    color: '#1C1C1E',
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 12,
    padding: 16,
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 20,
    backgroundColor: '#F2F2F7',
  },
  sendBtn: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  sendBtnDisabled: {
    backgroundColor: '#B4D2FF',
  },
  sendBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  }
});
