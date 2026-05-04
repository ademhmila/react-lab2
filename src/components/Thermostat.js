import { useState } from 'react';
import TemperatureDisplay from './TemperatureDisplay';
import TemperatureControl from './TemperatureControl';

export default function Thermostat() {
  const [temperature, setTemperature] = useState(20);

  return (
    <div style={{ border: '2px solid blue', padding: '20px', margin: '20px 0' }}>
      <h2>Thermostat</h2>
      <TemperatureDisplay temp={temperature} />
      <TemperatureControl 
        onIncrease={() => setTemperature(temperature + 1)} 
        onDecrease={() => setTemperature(temperature - 1)} 
      />
    </div>
  );
}