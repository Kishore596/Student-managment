const PORT = 3000;
app.use(XPathExpression.json());
app.get('/',(req,res)=>{
    res.send('student Managment API is running');
});
app.listen(port,()=>{
    console.log('server running on port ${PORT}')
});