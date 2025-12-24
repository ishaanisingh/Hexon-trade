import React from 'react';

function Main(params) {
    return( 
        <div className='container'>
            <div className='row'>
                <img src='media/home.Hero.png' alt='Main Image' />
                <h1>
                Invest in everything
                </h1>
                <p>
                    Online platform to invest in stocks, derivatives, mutual funds, and
                    more
                </p>
                <button className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}>


                Signup Now
               </button>
            </div>
        </div>
    );
}

export default Main;