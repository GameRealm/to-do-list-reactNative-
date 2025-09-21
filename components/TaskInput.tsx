import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function TaskInput({ onAddTask }) {
  const [input, setInput] = useState('');

  const handleAdd = () => {
    onAddTask(input);
    setInput('');
  };

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder="New..."
      />
      <Button style={styles.button} title="Додати" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: { flexDirection: 'row', marginBottom: 20 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E1DCE7',
    padding: 10,
    marginRight: 10,
    borderRadius: 5,
    color: '#fff'
  },

 button: {
     backgroundColor: '#fff'}
});
