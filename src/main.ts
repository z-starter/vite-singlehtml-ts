import "./reset.scss"
import "./app.scss"
import { GPU } from "gpu.js"

// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================
const imageInput = document.querySelector<HTMLInputElement>("#imageInput")!
const originalCanvas =
  document.querySelector<HTMLCanvasElement>("#originalCanvas")!
const outputCanvas = document.querySelector<HTMLCanvasElement>("#outputCanvas")!

// ==========================================
// 3. SETUP GPU & CANVAS
// ==========================================
const originalCtx = originalCanvas.getContext("2d")!
const gpu = new GPU({ canvas: outputCanvas })

const double = async (data: number[]) => {
  const doubleKernel = gpu.createKernel(
    function (d: Float32Array) {
      return d[this.thread.x] * 2
    },
    { output: [data.length] },
  )

  return await doubleKernel(data)
}

const list = [1, 2, 4, 6, 80, 100, 800]
const dlist = (await double(list)) as Float32Array
console.log("list: ", list.toString())
console.log("double list: ", dlist.toString())

// ==========================================
// 4. HANDLE IMAGE UPLOAD
// ==========================================
imageInput.addEventListener("change", (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return

  const img = new Image()
  img.onload = () => processImage(img) // Process when image is loaded
  img.src = URL.createObjectURL(file)
})

// ==========================================
// 5. PROCESS IMAGE WITH GPU
// ==========================================
function processImage(img: HTMLImageElement): void {
  // Make both canvases the exact same size as the uploaded image
  originalCanvas.width = img.width
  originalCanvas.height = img.height
  outputCanvas.width = img.width
  outputCanvas.height = img.height

  // Draw the original image to the first canvas
  originalCtx.drawImage(img, 0, 0)

  // Get the raw pixel data (an array of R, G, B, A values for every pixel)
  const imageData = originalCtx.getImageData(0, 0, img.width, img.height)
  const { width, height, data } = imageData

  // Create a GPU program (kernel) to convert pixels to grayscale
  const grayscaleKernel = gpu
    .createKernel(function (pixels: number[], width: number, height: number) {
      const x = this.thread.x
      const y = this.thread.y

      // Flip Y because GPU coordinates start at the bottom, but image data starts at the top
      const flippedY = height - 1 - y

      // Find the position of this pixel in the 1D array (4 values per pixel: R, G, B, Alpha)
      const i = (flippedY * width + x) * 4

      const r = pixels[i]
      const g = pixels[i + 1]
      const b = pixels[i + 2]

      // Standard grayscale conversion formula
      const gray = 0.299 * r + 0.587 * g + 0.114 * b

      // Draw the pixel (GPU.js expects color values between 0 and 1, not 0-255)
      this.color(gray / 255, gray / 255, gray / 255, 1)
    })
    .setOutput([width, height])
    .setGraphical(true)

  // Run the GPU program
  grayscaleKernel(data as any, width, height)
}
