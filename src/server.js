// import dotenv from 'dotenv';

// import express from 'express';
// import routes from './services/notes/routes/index.js';
// import cors from 'cors';
// import ErrorHandler from './middlewares/error-handler.js';


// dotenv.config();

// const app = express();
// const port = process.env.PORT || 3000;
// const host = process.env.NODE_ENV !== 'production' ? 'localhost' : '0.0.0.0';

// app.use(express.json());
// app.use(cors({
//     origin: '*'
// }));
// app.use('/', routes);

// app.use(express.json());
// app.use(routes);
// app.use(ErrorHandler);

// app.listen(port, () => {
//     console.log(`Server running at http://${host}:${port}`);
// });

import 'dotenv/config';
 
import express from 'express';
import routes from './routes/index.js';
import ErrorHandler from './middlewares/error.js';
import server from './server/index.js';
 
const app = express();
const port = 3000;
const host = process.env.NODE_ENV !== 'production' ? 'localhost' : '0.0.0.0';

app.use(express.json());
app.use(routes);
app.use(ErrorHandler);

server.listen(port, () => {
console.log(`Server running at http://${host}:${port}`);
});

export default app;

// import server from './server/index.js';
 
// const port = process.env.PORT;
// const host = process.env.HOST;
 
// server.listen(port, () => {
//   console.log(`Server running at http://${host}:${port}`);
// });