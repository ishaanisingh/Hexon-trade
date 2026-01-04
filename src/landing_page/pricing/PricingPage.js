import React from 'react';
import Brokerage from './Brokerage';
import main from './main';
import OpenAccount from "../OpenAccount";

function PricingPage
() {
    return ( 
        <>
          <main />
          <OpenAccount />
          <Brokerage />
        </>
     );
}

export default PricingPage
;