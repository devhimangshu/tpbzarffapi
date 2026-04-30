export default async function handler(req, res) {
  const { uid } = req.query;

  if (!uid) {
    return res.status(400).json({
      status: false,
      message: "UID is required"
    });
  }

  try {
    const apiRes = await fetch(`https://topupbazaar.org/fetch-freefire-name.php?uid=${uid}`);
    const data = await apiRes.json();

    res.setHeader("Access-Control-Allow-Origin", "*"); // allow all origins

    return res.status(200).json(data);

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "Server error",
      error: error.message
    });
  }
}
