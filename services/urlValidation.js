function isValidUrl(url) {
    try {
        new URL(url);
    } catch (error) {
        return false;
    }
}
export default isValidUrl;