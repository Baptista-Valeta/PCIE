const { UtilizadorModel } = require("../models");

const GetUser = (email) => {
   return UtilizadorModel.findOne({
      where: {
         email: email
      }
   });
};


module.exports = {
   GetUser
};
