import React from 'react';
import CreateTicket from './CreateTicket';
import Main from './main';
import Footer from '../Footer';
import Navbar from '../NavBar';

function SupportPage() {
    return ( 
        <>
          <Navbar />
          <CreateTicket />
          <Main />
          <Footer />
        </>
     );
}

export default SupportPage;