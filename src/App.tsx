import { PetSyncProvider, usePetSync } from './context/PetSyncContext';
import { AuthScreen } from './screens/AuthScreen';
import { HomeDashboard } from './screens/HomeDashboard';
import { MyPetsScreen } from './screens/MyPetsScreen';
import { PetAlertaScreen } from './screens/PetAlertaScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { ReportFoundScreen } from './screens/ReportFoundScreen';
import { ReportLostScreen } from './screens/ReportLostScreen';
import { SightingsMapScreen } from './screens/SightingsMapScreen';
import { SmartCollarScreen } from './screens/SmartCollarScreen';
import { SplashScreen } from './screens/SplashScreen';

function ScreenRouter() {
  const { screen } = usePetSync();

  switch (screen) {
    case 'splash':
      return <SplashScreen />;
    case 'login':
      return <AuthScreen initialMode="login" />;
    case 'register':
      return <AuthScreen initialMode="register" />;
    case 'home':
      return <HomeDashboard />;
    case 'pets':
      return <MyPetsScreen />;
    case 'collar':
      return <SmartCollarScreen />;
    case 'map':
      return <SightingsMapScreen />;
    case 'alerts':
      return <PetAlertaScreen />;
    case 'report-lost':
      return <ReportLostScreen />;
    case 'report-found':
      return <ReportFoundScreen />;
    case 'profile':
      return <ProfileScreen />;
    default:
      return <SplashScreen />;
  }
}

export default function App() {
  return (
    <PetSyncProvider>
      <ScreenRouter />
    </PetSyncProvider>
  );
}
