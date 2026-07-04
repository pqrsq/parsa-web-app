import { AppProvider, useApp } from '@/context/AppContext';
import ChatScreen from '@/components/ChatScreen';
import ViewerScreen from '@/components/ViewerScreen';
import OnboardingScreen from '@/components/OnboardingScreen';
import DownloadSheet from '@/components/DownloadSheet';

function AppContent() {
  const { screen, showOnboarding, showDownloadSheet } = useApp();

  // Always show onboarding first
  if (showOnboarding) {
    return <OnboardingScreen />;
  }

  return (
    <div className="mx-auto h-full max-w-md overflow-hidden bg-dark-bg shadow-2xl">
      {/* Screen transitions */}
      <div className="h-full">
        {screen === 'chat' ? (
          <div key="chat" className="page-transition h-full">
            <ChatScreen />
          </div>
        ) : (
          <div key="viewer" className="page-transition h-full">
            <ViewerScreen />
          </div>
        )}
      </div>

      {/* Download Bottom Sheet */}
      {showDownloadSheet && <DownloadSheet />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
