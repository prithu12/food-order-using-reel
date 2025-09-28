const ImageKit = require("@imagekit/nodejs");

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(buffer, fileName) {
    if (!buffer) throw new Error("No file buffer");
    const base64 = Buffer.isBuffer(buffer) ? buffer.toString('base64') : buffer;
    return await imagekit.files.upload({
        file: base64,
        fileName,
        useUniqueFileName: true,
        folder: "/foods"
    });
}

module.exports = { uploadFile };