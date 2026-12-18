const { sendSuccessResponse } = require('../utils/sendSuccessResponse');

const base_route = (router) => {
   router.get('/', (req, res) => {
      console.log('[GET] /pcie');

      sendSuccessResponse(res, "server running in port 3200", null);
   });
};

module.exports = base_route;