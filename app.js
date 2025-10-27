const express=require('express');

const app=express();

const authRouter=require('./routes/authRouter');
const borrRouter=require('./routes/borrowerRouter');
const payRouter=require('./routes/payRouter');

app.use(express.json());

app.use('/api/auth',authRouter);
app.use('/api/borr',borrRouter);
app.use('/api/payment', payRouter);

module.exports=app;