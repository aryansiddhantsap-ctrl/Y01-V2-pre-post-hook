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
//router.get('/', checkScope, async (req, res) => { --> checkscope for role level authorization

//1. Get customer post-hook logic
const getcustomer = require('./customer-posthook/customer-posthook-get');
router.get('/', async (req, res) => {
  await getcustomer(req, res);
});

//2. Post customer post-hook logic
const postcustomer = require('./customer-posthook/customer-posthook-post');
router.post('/', async (req, res) => {
  await postcustomer(req, res);
});

//3. Put customer post-hook logic
const putcustomer = require('./customer-posthook/customer-posthook-put');
router.put('/', async (req, res) => {
  await putcustomer(req, res);
});

//4. Delete customer post-hook logic
const deletecustomer = require('./customer-posthook/customer-posthook-delete');
router.delete('/', async (req, res) => {
  await deletecustomer(req, res);
});

module.exports = router;