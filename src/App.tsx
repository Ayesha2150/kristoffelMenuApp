import React, { useState } from "react";
import SplashScreen from "./components/SplashScreen";
import HomeScreen from "./components/HomeScreen";
import AddMenuScreen from "./components/AddMenuScreen";
import GuestViewScreen from "./components/GuestViewScreen";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  course: string;
  price: number;
}

type Screen = "home" | "add" | "guest";

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  const addMenuItem = (item: Omit<MenuItem, "id">) => {
    const newItem: MenuItem = {
      ...item,
      id: Date.now().toString(),
    };
    setMenuItems([...menuItems, newItem]);
  };

  const removeMenuItem = (id: string) => {
    setMenuItems(menuItems.filter(item => item.id !== id));
  };

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case "add":
        return (
          <AddMenuScreen
            menuItems={menuItems}
            onAddItem={addMenuItem}
            onRemoveItem={removeMenuItem}
            onBack={() => setCurrentScreen("home")}
          />
        );
      case "guest":
        return (
          <GuestViewScreen
            menuItems={menuItems}
            onBack={() => setCurrentScreen("home")}
          />
        );
      default:
        return (
          <HomeScreen
            menuItems={menuItems}
            onNavigate={setCurrentScreen}
          />
        );
    }
  };

  return renderScreen();
};

export default App;