import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const CloseButton = ({ isOpen, toggleSidebar }) => {
  return (
    <View style={styles.container}>
      {!isOpen ? (
        <TouchableOpacity onPress={toggleSidebar} style={styles.btn}>
          <Text style={styles.btnText}>&#8801;</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={toggleSidebar} style={styles.cancel}>
          <Text style={styles.cancelText}>&#x2715;</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 25,
    left: 5,
    zIndex: 1111,
  },
  btn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 3,
    backgroundColor: 'transparent',
  },
  btnText: {
    fontSize: 35,
    color: '#001135',
  },
  cancel: {
    position: 'absolute',
    left: 190,
    top: -14,
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: 3,
  },
  cancelText: {
    fontSize: 30,
    color: '#fff',
  },
});

export default CloseButton;
