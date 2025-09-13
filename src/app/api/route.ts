export async function POST(request: Request) {
  try {
    const { link } = await request.json();

    if (!link || typeof link !== "string") {
      return new Response(JSON.stringify({ error: "Invalid link" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // For now, just log the link
    console.log("Received link:", link);

    return new Response(JSON.stringify({ message: "Link received" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Invalid request" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
}
