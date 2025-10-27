import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './navigation/StackNavigator';
import CloseButton from './components/CloseButton';
import Sidebar from './components/Sidebar';

export default function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <NavigationContainer>
      <CloseButton isOpen={isSidebarOpen} toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />
      <Sidebar visible={isSidebarOpen} />
      <StackNavigator />
    </NavigationContainer>
  );
}