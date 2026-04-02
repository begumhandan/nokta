import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Text, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';

interface MessageInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export const MessageInput: React.FC<MessageInputProps> = ({ onSend, disabled }) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim() && !disabled) {
      onSend(text.trim());
      setText('');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, disabled && styles.inputDisabled, { maxHeight: 100 }]}
        placeholder="Refine your idea..."
        value={text}
        onChangeText={setText}
        multiline={true}
        editable={!disabled}
        blurOnSubmit={true}
        onSubmitEditing={handleSend}
      />
      <TouchableOpacity 
        style={[styles.sendBtn, (!text.trim() || disabled) && styles.sendBtnDisabled]} 
        onPress={handleSend}
        disabled={!text.trim() || disabled}
      >
        <Text style={styles.sendBtnText}>Send</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 12,
    fontSize: 16,
    color: '#1C1C1E',
    minHeight: 40,
  },
  inputDisabled: {
    backgroundColor: '#E5E5EA',
    color: '#8E8E93',
  },
  sendBtn: {
    backgroundColor: '#007AFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    justifyContent: 'center',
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
