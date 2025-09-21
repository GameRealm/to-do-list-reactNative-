import React from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet } from 'react-native';

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <View style={styles.task}>
      <TouchableOpacity onPress={onToggle} style={{ flex: 1 }}>
        <Text style={[styles.taskText, task.done && styles.taskDone]}>
          {task.text}
        </Text>
      </TouchableOpacity>
      <Button title="X" color="red" onPress={onDelete} />
    </View>
  );
}

const styles = StyleSheet.create({
  task: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  taskText: { fontSize: 18 , color: '#fff'},
  taskDone: { textDecorationLine: 'line-through', color: '#E59A2A', }
});
