import express from 'express';
import cookieParse from 'cookie-parser';
import router from './routes/auth.routes.js';
import Mrouter from './routes/music.routes.js';


const app = express();

app.use(express.json());
app.use(cookieParse());

app.use('/api/auth', router);
app.use('/api/music', Mrouter);


export default app;