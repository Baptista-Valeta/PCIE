const base_route = (router) => {
   router.get('/', (req, res) => {
      console.log('[GET] /pcie');

      return res.status(200).json({
         sucess: true,
         message: {
            status: 'online',
            running: 'server running in port 3200'
         }
      });
   });
};

module.exports = base_route;