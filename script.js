// koneksi MQTT WebSocket
const client = mqtt.connect("wss://broker.emqx.io:8084/mqtt");

client.on("connect", () => {
  console.log("MQTT Connected");

  // subscribe topic dari ESP32
  client.subscribe("aquarium/suhu_air");
  client.subscribe("aquarium/suhu_ruangan");
  client.subscribe("aquarium/kelembapan");
  client.subscribe("aquarium/gas");
});

client.on("message", (topic, message) => {

  const value = message.toString();

  console.log(topic + " : " + value);

  // suhu air
  if (topic === "aquarium/suhu_air") {
    document.getElementById("temp").innerText = value + " °C";
  }

  // kelembapan
  if (topic === "aquarium/kelembapan") {
    document.getElementById("hum").innerText = value + " %";
  }

  // gas
  if (topic === "aquarium/gas") {
    document.getElementById("gas").innerText = value;
  }

  // suhu ruangan
  if (topic === "aquarium/suhu_ruangan") {
    document.getElementById("roomtemp").innerText = value + " °C";
  }

});