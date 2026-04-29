
npm run dev

should see:
Server running on http://localhost:3000

////
POST http://localhost:3000/api/openai/chat
request body:
{
  "prompt": "china currency is what"
}

response body:
{
  "reply": "Renminbi (yuan), currency code CNY."
}