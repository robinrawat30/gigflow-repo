// Helper to add credentials to all fetch calls if needed, 
// but for now we are doing it manually in AuthContext.
// We should probably have a consistent API handler.

export const apiCall = async (endpoint, method = 'GET', body = null) => {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include', // Transmit cookies
    };
    if (body) {
        options.body = JSON.stringify(body);
    }

    // For local dev with proxy, we could just use /api/... but we didn't setup vite proxy.
    // So using full URL.
    try {
        const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const res = await fetch(`${baseUrl}${endpoint}`, options);
        // Handle non-JSON responses (like 404 HTML or 500 text)
        const contentType = res.headers.get("content-type");
        if (contentType && contentType.indexOf("application/json") !== -1) {
            const data = await res.json();
            return { status: res.status, ok: res.ok, data };
        } else {
            // Text/HTML response
            const text = await res.text();
            console.error("Non-JSON API response:", text);
            return { status: res.status, ok: res.ok, data: { message: text || res.statusText } };
        }
    } catch (error) {
        console.error("API Call Error:", error);
        return { status: 500, ok: false, data: { message: "Network Error: Failed to connect to server" } };
    }
};
