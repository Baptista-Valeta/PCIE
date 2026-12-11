module.exports.sendSuccessResponse = (res, message, data, statusCode = 200) => {
   return res.status(statusCode).json({
      success: true,
      message: message,
      data: data
   });
};

// Função para padronizar a paginação