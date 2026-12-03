import { Readable } from 'node:stream'
import cloudinary from '../config/cloudinary.js'

// Mengunggah foto ke Cloudinary dan mengembalikan hasilnya.
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: 'lapor-pontianak/reports',
        resource_type: 'image',
      },
      (error, result) => {
        if (error) {
          reject(error)
        } else {
          resolve(result)
        }
      },
    )

    Readable.from(buffer).pipe(uploadStream)
  })
}

export default uploadToCloudinary
