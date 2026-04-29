import express from 'express';
import cors from 'cors';

const app = express()

app.use(cors())
app.use(express.json())

app.get('/api/status', (req, res) => {
  res.json({
    success: true,
    message: 'API com TypeScript 🚀'
  })
})

app.listen(3000, () => {
  console.log('Servidor rodando')
})
