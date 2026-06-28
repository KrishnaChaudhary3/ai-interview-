const Groq = require('groq-sdk')

const client = new Groq({ apiKey: process.env.GROQ_API_KEY })

exports.chat = async (req, res) => {
  try {
    const { message, role, history = [], systemPrompt } = req.body

    const system = systemPrompt || `You are a professional ${role} interviewer at a top tech company.
    Your job is to conduct a realistic mock interview.
    - Ask one question at a time
    - After the candidate answers, give brief constructive feedback (2-3 lines)
    - Then ask the next relevant question
    - Be encouraging but honest
    - Keep responses concise and professional
    - After 5-6 questions, wrap up the interview with an overall feedback summary`

    const messages = [
      { role: 'system', content: system },
      ...history,
      { role: 'user', content: message }
    ]

    console.log('Calling Groq API...')

    const response = await client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages,
      max_tokens: 1024
    })

    console.log('Groq responded successfully!')
    res.json({ reply: response.choices[0].message.content })

  } catch (error) {
    console.log('AI error:', error.message)
    res.status(500).json({ message: 'AI error', error: error.message })
  }
}
