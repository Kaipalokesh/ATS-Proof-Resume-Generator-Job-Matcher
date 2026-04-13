import React from 'react';
import { ResumeProvider } from './context/ResumeContext';
import TopBar from './components/layout/TopBar';
import StatusBar from './components/layout/StatusBar';
import MainLayout from './components/layout/MainLayout';

export default function App() {
  return (
    <ResumeProvider>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
        <TopBar />
        <MainLayout />
        <StatusBar />
      </div>
    </ResumeProvider>
  );
}
