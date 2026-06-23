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

//1. Get case post-hook logic
const getcase = require('./case-posthook/case-posthook-get');
router.get('/', async (req, res) => {
  await getcase(req, res);
});

//2. Post case post-hook logic
const postcase = require('./case-posthook/case-posthook-post');
router.post('/', async (req, res) => {
  await postcase(req, res);
});

//3. Put case post-hook logic
const putcase = require('./case-posthook/case-posthook-put');
router.put('/', async (req, res) => {
  await putcase(req, res);
});

//4. Delete case post-hook logic
const deletecase = require('./case-posthook/case-posthook-delete');
router.delete('/', async (req, res) => {
  await deletecase(req, res);
});

module.exports = router;