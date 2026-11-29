const express = require('express');

const router = express.Router();

router.get('/pcie', (req, res) => {
   console.log('[GET] /pcie');

   return res.status(200).json({
      sucess: true,
      message: {
         status: 'online',
         running: 'server running in port 3200'
      }
   });
});

module.exports = router;