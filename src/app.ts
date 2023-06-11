import express from 'express';
import routes from './routes';

const app = express();

app.use(express.json());
app.use(routes.loginRouter);
app.use(routes.productsRouter);
// app.use(routes.ordersRouter);

export default app;
