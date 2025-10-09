const ImageKit = require("imagekit");

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(buffer, fileName) {
    try {
        if (!buffer) {
            throw new Error("No file buffer provided");
        }
        
        const base64 = Buffer.isBuffer(buffer) ? buffer.toString('base64') : buffer;
        
        const uploadResult = await imagekit.upload({
            file: base64,
            fileName: fileName + '.mp4',
            useUniqueFileName: true,
            folder: "/food-videos",
            tags: ['food', 'video', 'reel']
        });
        
        console.log('ImageKit upload successful:', uploadResult.url);
        return uploadResult;
    } catch (error) {
        console.error('ImageKit upload error:', error);
        throw error;
    }
}

module.exports = { uploadFile };