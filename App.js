import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AppProvider, AppContext } from './AppContext';
import ShopTab from './ShopTab';
import CartTab from './CartTab';

const Tab = createBottomTabNavigator();

// Inner component so it can read the context (it sits inside the Provider).
function Tabs() {
  const { cart } = useContext(AppContext);
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Shop" component={ShopTab} />
      <Tab.Screen
        name="Cart"
        component={CartTab}
        options={{ tabBarBadge: itemCount > 0 ? itemCount : undefined }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Tabs />
      </NavigationContainer>
    </AppProvider>
  );
}