module.exports = async (req, res) => {
    if (req.method !== 'GET') {
        return res.status(405).json({
            error: 'Method not allowed'
        });
    }

    const apiKey = process.env.RAPIDAPI_KEY;
    const query = req.query.q;

    if (!apiKey) {
        return res.status(500).json({
            error: 'RAPIDAPI_KEY is missing'
        });
    }

    if (!query || typeof query !== 'string' || !query.trim()) {
        return res.status(400).json({
            error: 'Search query is required'
        });
    }

    try {
        const response = await fetch(
            `https://deezerdevs-deezer.p.rapidapi.com/search?q=${encodeURIComponent(query)}`,
            {
                method: 'GET',
                headers: {
                    'x-rapidapi-key': apiKey,
                    'x-rapidapi-host': 'deezerdevs-deezer.p.rapidapi.com'
                }
            }
        );

        const data = await response.json();

        return res.status(response.status).json(data);

    } catch (error) {
        console.error('Deezer API Error:', error);

        return res.status(500).json({
            error: 'Failed to fetch music data'
        });
    }
};
