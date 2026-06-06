const app = require("./index.js");
app.listen(3000, () => {
  console.log('server started');
});
app.post("/add",function(req,res){
   try{
     const { num1, num2 } = req.body;

    if (num1 === undefined || num2 === undefined) {
      return res.status(400).json({
        status: "failure",
        message: "num1 and num2 are required"
      });
    }

    const sum = Number(num1) + Number(num2);

    res.status(200).json({
      status: "success",
      message: "the sum of given two numbers",
      sum: sum
    });
   }catch(err){
     res.status(500).json({
      status: "error",
      message: err.message
    });
   }
})
