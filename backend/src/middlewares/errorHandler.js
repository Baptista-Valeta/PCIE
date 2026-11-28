const errorHandler = (err, req, res, next) => {
   const statusCode = err.statusCode || 500;

   res.status(statusCode).json({
      sucess: false,
      message: statusCode === 500 ?
         'Erro interno do servidor!': 
         err.message
   });
};

module.exports = errorHandler;