import { useState } from "react";
import "./Settings.css";

import ProfileCard from "../../components/Settings/ProfileCard";
import SettingCategory from "../../components/Settings/SettingCategory";

function Settings() {
  const [settings, setSettings] = useState({
    darkMode: true,
    animations: true,
    notifications: false,
  });

  const toggleSetting = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="settings-page">
      <h1 className="page-title">Settings</h1>

      <ProfileCard />

      <SettingCategory
        title="Appearance"
        items={[
          {
            label: "Dark Mode",
            value: settings.darkMode,
            key: "darkMode",
          },
          {
            label: "Animations",
            value: settings.animations,
            key: "animations",
          },
        ]}
        onToggle={toggleSetting}
      />

      <SettingCategory
        title="Notifications"
        items={[
          {
            label: "Reminder Alerts",
            value: settings.notifications,
            key: "notifications",
          },
        ]}
        onToggle={toggleSetting}
      />
    </div>
  );
}

export default Settings;