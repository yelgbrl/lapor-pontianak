import multer from 'multer'

// Menyimpan file sementara di memori sebelum dikirim ke Cloudinary.
const storage = multer.memoryStorage()

// Hanya menerima format gambar yang diperbolehkan.
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

  if (!allowedTypes.includes(file.mimetype)) {
    return cb(new Error('Format foto harus JPG, PNG, atau WEBP.'))
  }

  cb(null, true)
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
})

// Menangani kesalahan saat file diunggah.
export const uploadReportPhoto = (req, res, next) => {
  upload.single('photo')(req, res, (error) => {
    if (error) {
      const message =
        error.code === 'LIMIT_FILE_SIZE'
          ? 'Ukuran foto maksimal 5 MB.'
          : error.message

      return res.status(400).json({
        success: false,
        message,
      })
    }

    next()
  })
}
