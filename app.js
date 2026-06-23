const express = require('express');
const app = express();

app.use(express.json());

// -- @sap/xsenv read btp destination and xsuaa service credentials from environment variables
const xsenv = require('@sap/xsenv');
xsenv.loadEnv();
const services = xsenv.getServices({
  xsuaa: { name: 'generic-custom-app-access-xsuaa' }, // ← specify service by name
  //xsuaa: { tag: 'xsuaa' } // using tag can have conflict if multiple exist with same name in btp
});

//-- @sap/xssec validates and decodes JWT tokens issued by SAP XSUAA
const { XssecPassportStrategy, XsuaaService } = require('@sap/xssec'); 
const xsuaaService = new XsuaaService(services.xsuaa); // ← wrap in Service object

//-- passport check your incoming token and validate it against the XSUAA service
const passport = require('passport');
passport.use('JWT', new XssecPassportStrategy(xsuaaService)); // ← pass service not raw creds
app.use(passport.initialize());

const checkAuth = passport.authenticate('JWT', { session: false });


//--1. Import customer routes
const customerprehook = require('./routes/customer/route-customer-prehook');
const customerposthook = require('./routes/customer/route-customer-posthook');
app.use('/customer-prehook', checkAuth, customerprehook);
app.use('/customer-posthook', checkAuth, customerposthook);

//--2. Import case routes
const caserprehook = require('./routes/case/route-case-prehook');
const caseposthook = require('./routes/case/route-case-posthook');
app.use('/case-prehook', checkAuth, caserprehook);
app.use('/case-posthook', checkAuth, caseposthook);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});