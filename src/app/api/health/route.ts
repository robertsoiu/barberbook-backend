export async function GET() {
  return new Response(
    JSON.stringify({ 
      message: "BarberBook API is running",
      status: "healthy"
    }),
    {
      headers: {
        'Content-Type': 'application/json'
      }
    }
  );
}
