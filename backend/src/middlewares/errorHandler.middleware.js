const errorHandler = (err, req, res, next) => {
   const statusCode = err.statusCode || 500;

   console.log('Error: ', err.message);

   res.status(statusCode).json({
      sucess: false,
      statusCode: statusCode,
      message: statusCode === 500 ?
         'Erro interno do servidor!': 
         err.message
   });
};

module.exports = errorHandler;