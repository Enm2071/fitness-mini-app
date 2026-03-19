import { config } from 'dotenv'
import { createApp } from './app'

config()

const app = createApp()
const port = Number(process.env.PORT ?? 3001)

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`)
})
