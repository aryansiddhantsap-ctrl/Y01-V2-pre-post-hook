const express = require('express');
const router = express.Router();

// use checkscope for role level authorization if needed, currently only authentication is implemented
function checkScope(req, res, next) {
  if (!req.authInfo.checkScope('$XSAPPNAME.customerhook')) {
    return res.status(403).json({ 
      error: 'Forbidden',
      message: 'Missing required scope: customerhook' 
    });
  }
  next();
}
//router.get('/', checkScope, async (req, res) => { --> checkscope for role level 

//1. Get customer pre-hook logic
const getcustomer = require('./customer-prehook/customer-prehook-get');
router.get('/', async (req, res) => {
  await getcustomer(req, res);
});

//2. Post customer pre-hook logic
const postcustomer = require('./customer-prehook/customer-prehook-post');
router.post('/', async (req, res) => {
  await postcustomer(req, res);
});

//3. Put customer pre-hook logic
const putcustomer = require('./customer-prehook/customer-prehook-put');
router.put('/', async (req, res) => {
  await putcustomer(req, res);
});

//4. Delete customer pre-hook logic
const deletecustomer = require('./customer-prehook/customer-prehook-delete');
router.delete('/', async (req, res) => {
  await deletecustomer(req, res);
});

module.exports = router;