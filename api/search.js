export default async function handler(req, res) {
  try {
    const username = process.env.SIMPLYRETS_USERNAME;
    const password = process.env.SIMPLYRETS_PASSWORD;

    if (!username || !password) {
      return res.status(500).json({
        error: "Missing SimplyRETS credentials"
      });
    }

    const auth = Buffer.from(
      `${username}:${password}`
    ).toString("base64");

    const response = await fetch(
      "https://api.simplyrets.com/properties?limit=1",
      {
        headers: {
          Authorization: `Basic ${auth}`,
          Accept: "application/json"
        }
      }
    );

    if (!response.ok) {
      return res.status(response.status).json({
        error: "SimplyRETS connection failed",
        status: response.status
      });
    }

    const data = await response.json();

    return res.status(200).json({
      success: true,
      message: "SimplyRETS connection successful",
      count: Array.isArray(data) ? data.length : 0
    });

  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
}
