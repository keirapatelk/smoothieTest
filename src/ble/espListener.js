export async function connectESP(callback) {

  const device = await navigator.bluetooth.requestDevice({
    filters: [{ namePrefix: "ESP32" }],
    optionalServices: ["12345678-1234-1234-1234-123456789abc"]
  });

  const server = await device.gatt.connect();

  const service = await server.getPrimaryService(
    "12345678-1234-1234-1234-123456789abc"
  );

  const characteristic = await service.getCharacteristic(
    "abcdefab-1234-1234-1234-abcdefabcdef"
  );

  await characteristic.startNotifications();

  characteristic.addEventListener(
    "characteristicvaluechanged",
    event => {

      const value = new TextDecoder().decode(event.target.value);

      if (value === "pressed") {
        callback();
      }

    }
  );
}