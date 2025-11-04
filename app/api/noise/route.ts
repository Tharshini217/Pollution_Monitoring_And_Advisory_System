import { type NextRequest, NextResponse } from "next/server"
import { spawn } from "child_process"
import path from "path"
import fs from "fs"
import { writeFile } from "fs/promises"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "Audio file is required" }, { status: 400 })
    }

    // Save audio file temporarily
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const tempPath = path.join(process.cwd(), "temp_audio.wav")
    await writeFile(tempPath, buffer)

    // Call Python prediction script
    const pythonScript = path.join(process.cwd(), "api-python", "noise-predict.py")
    const python = spawn("python3", [pythonScript, tempPath])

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
        // Clean up temp file
        if (fs.existsSync(tempPath)) {
          fs.unlinkSync(tempPath)
        }

        if (code !== 0) {
          console.error("[v0] Python script error:", error)
          resolve(NextResponse.json({ error: "Analysis failed" }, { status: 500 }))
        } else {
          try {
            const analysis = JSON.parse(result)
            resolve(NextResponse.json(analysis))
          } catch (e) {
            console.error("[v0] JSON parse error:", e)
            resolve(NextResponse.json({ error: "Invalid response from analysis service" }, { status: 500 }))
          }
        }
      })
    })
  } catch (error) {
    console.error("[v0] API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
