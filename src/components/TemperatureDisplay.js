export default function TemperatureDisplay({ temp }) {
  let message = "It's comfortable";
  if (temp < 15) message = "It's cold!";
  if (temp > 25) message = "It's warm!";

  return (
    <div>
      <h3>Current Temperature: {temp}°C</h3>
      <p>{message}</p>
    </div>
  );
}