import { type NextRequest, NextResponse } from "next/server"
import { spawn } from "child_process"
import path from "path"

export async function POST(request: NextRequest) {
  try {
    const { city } = await request.json()

    if (!city) {
      return NextResponse.json({ error: "City name is required" }, { status: 400 })
    }

    const apiKey = process.env.AQICN_API_KEY || "4a379471371cc8aeecfde4c5a6ba315c"

    // Call Python prediction script
    const pythonScript = path.join(process.cwd(), "api-python", "air-predict.py")
    const python = spawn("python3", [pythonScript, city, apiKey])

    let result = ""
    let error = ""

    python.stdout.on("data", (data) => {
      result += data.toString()
    })

    python.stderr.on("data", (data) => {
      error += data.toString()
    })

    return new Promise((resolve) => {
      python.on("close", (code) => {
        if (code !== 0) {
          console.error("[v0] Python script error:", error)
          resolve(NextResponse.json({ error: "Prediction failed" }, { status: 500 }))
        } else {
          try {
            const prediction = JSON.parse(result)
            resolve(NextResponse.json(prediction))
          } catch (e) {
            console.error("[v0] JSON parse error:", e)
            resolve(NextResponse.json({ error: "Invalid response from prediction service" }, { status: 500 }))
          }
        }
      })
    })
  } catch (error) {
    console.error("[v0] API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
