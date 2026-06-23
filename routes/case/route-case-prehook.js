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

//1. Get case pre-hook logic
const getcase = require('./case-prehook/case-prehook-get');
router.get('/', async (req, res) => {
  await getcase(req, res);
});

//2. Post case pre-hook logic
const postcase = require('./case-prehook/case-prehook-post');
router.post('/', async (req, res) => {
  await postcase(req, res);
});

//3. Put case pre-hook logic
const putcase = require('./case-prehook/case-prehook-put');
router.put('/', async (req, res) => {
  await putcase(req, res);
});

//4. Delete case pre-hook logic
const deletecase = require('./case-prehook/case-prehook-delete');
router.delete('/', async (req, res) => {
  await deletecase(req, res);
});

module.exports = router;