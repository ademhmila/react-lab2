import { useState } from 'react';

export default function AppSettings() {
  const [settings, setSettings] = useState({
    theme: 'light',
    fontSize: 'medium',
    soundEnabled: true
  });

  return (
    <div>
      <p>Theme: {settings.theme} | Font: {settings.fontSize} | Sound: {settings.soundEnabled ? 'On' : 'Off'}</p>
      <button onClick={() => setSettings({ ...settings, theme: settings.theme === 'light' ? 'dark' : 'light' })}>
        Toggle Theme
      </button>
      <button onClick={() => setSettings({ ...settings, fontSize: settings.fontSize === 'small' ? 'medium' : settings.fontSize === 'medium' ? 'large' : 'small' })}>
        Change Font Size
      </button>
      <button onClick={() => setSettings({ ...settings, soundEnabled: !settings.soundEnabled })}>
        Toggle Sound
      </button>
    </div>
  );
}