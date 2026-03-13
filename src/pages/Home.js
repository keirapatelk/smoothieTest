import supabase from "../config/supabaseClient"
import { useEffect, useState } from "react"

//components
import SmoothieCard from "../components/SmoothieCard"

const Home = () => {
  const [fetchError, setFetchError] = useState(null)
  const [smoothies, setSmoothies] = useState(null)
  const [bleStatus, setBleStatus] = useState("Not connected")

  const fetchSmoothies = async () => {
    const { data, error } = await supabase
      .from("smoothies")
      .select()
      .order("id", { ascending: false })

    if (error) {
      setFetchError("Could not fetch the smoothies")
      setSmoothies(null)
      console.log(error)
    }

    if (data) {
      setSmoothies(data)
      setFetchError(null)
    }
  }

  const logESPEvent = async () => {
    const { error } = await supabase
      .from("smoothies")
      .insert([
        {
          title: "esp",
          method: "electric",
          rating: 3,
        },
      ])

    if (error) {
      console.log("Insert failed:", error)
    } else {
      console.log("Inserted ESP row")
      fetchSmoothies()
    }
  }

  const connectESP = async () => {
    try {
      setBleStatus("Requesting ESP32...")

      const device = await navigator.bluetooth.requestDevice({
        filters: [{ namePrefix: "ESP32" }],
        optionalServices: ["19b10000-e8f2-537e-4f6c-d104768a1214"],
      })

      setBleStatus("Connecting...")

      const server = await device.gatt.connect()

      const service = await server.getPrimaryService(
        "19b10000-e8f2-537e-4f6c-d104768a1214"
      )

      const characteristic = await service.getCharacteristic(
        "19b10001-e8f2-537e-4f6c-d104768a1214"
      )

      await characteristic.startNotifications()

      characteristic.addEventListener(
        "characteristicvaluechanged",
        async (event) => {
          const value = new TextDecoder().decode(event.target.value)

          console.log("BLE received:", value)

          if (value === "pressed") {
            await logESPEvent()
          }
        }
      )

      setBleStatus("ESP32 connected and listening")
    } catch (err) {
      console.log("BLE connection failed:", err)
      setBleStatus("BLE connection failed")
    }
  }

  useEffect(() => {
    fetchSmoothies()
  }, [])

  return (
    <div className="page home">
      <button onClick={connectESP}>Connect ESP32</button>
      <p>{bleStatus}</p>

      {fetchError && <p>{fetchError}</p>}

      {smoothies && (
        <div className="smoothies">
          <div className="smoothie-grid">
            {smoothies.map((smoothie) => (
              <SmoothieCard key={smoothie.id} smoothie={smoothie} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Home