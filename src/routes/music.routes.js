import express from 'express';
import { createMusic, createAlbum } from '../controller/music.controller.js'
import multer from 'multer';

const upload = multer({
    storage: multer.memoryStorage()
})

const Mrouter = express.Router();

Mrouter.post("/upload", upload.single("music"), createMusic)

Mrouter.post("/album", createAlbum)

export default Mrouter;