import React from 'react'

export default function LatestOffer() {
  return (
   <>
   
    <section className="product-thumb-slider section-padding">
      <div className="container">
        <div className="text-center pb-3">
          <h3 className="mb-0 h3 fw-bold">What We Offer!</h3>
          <p className="mb-0 text-capitalize">The purpose of lorem ipsum</p>
        </div>
        <div className="row row-cols-1 row-cols-lg-4 g-4">
          <div className="col d-flex">
            <div className="card depth border-0 rounded-0 border-bottom border-primary border-3 w-100">
              <div className="card-body text-center">
                <div className="h1 fw-bold my-2 text-primary">
                  <i className="bi bi-truck"></i>
                </div>
                <h5 className="fw-bold">Free Delivery</h5>
                <p className="mb-0">Nor again is there anyone who loves or pursues or desires to obtain pain of itself.</p>
              </div>
            </div>
          </div>
          <div className="col d-flex">
            <div className="card depth border-0 rounded-0 border-bottom border-danger border-3 w-100">
              <div className="card-body text-center">
                <div className="h1 fw-bold my-2 text-danger">
                  <i className="bi bi-credit-card"></i>
                </div>
                <h5 className="fw-bold">Secure Payment</h5>
                <p className="mb-0">Nor again is there anyone who loves or pursues or desires to obtain pain of itself.</p>
              </div>
            </div>
          </div>
          <div className="col d-flex">
            <div className="card depth border-0 rounded-0 border-bottom border-success border-3 w-100">
              <div className="card-body text-center">
                <div className="h1 fw-bold my-2 text-success">
                  <i className="bi bi-minecart-loaded"></i>
                </div>
                <h5 className="fw-bold">Free Returns</h5>
                <p className="mb-0">Nor again is there anyone who loves or pursues or desires to obtain pain of itself.</p>
              </div>
            </div>
          </div>
          <div className="col d-flex">
            <div className="card depth border-0 rounded-0 border-bottom border-warning border-3 w-100">
              <div className="card-body text-center">
                <div className="h1 fw-bold my-2 text-warning">
                  <i className="bi bi-headset"></i>
                </div>
                <h5 className="fw-bold">24/7 Support</h5>
                <p className="mb-0">Nor again is there anyone who loves or pursues or desires to obtain pain of itself.</p>
              </div>
            </div>
          </div>
        </div>
       
      </div>
    </section>
  


    
    <section className="section-padding bg-section-2">
      <div className="container">
        <div className="card border-0 rounded-0 p-3 depth">
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-6 text-center">
              <img src="assets/images/extra-images/promo-large.webp" className="img-fluid rounded-0" alt="..."></img>
            </div>
            <div className="col-lg-6">
              <div className="card-body">
                <h3 className="fw-bold">New Features of Trending Products</h3>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item bg-transparent px-0">Contrary to popular belief, Lorem Ipsum is not simply
                    random text.</li>
                  <li className="list-group-item bg-transparent px-0">All the Lorem Ipsum generators on the Internet tend.
                  </li>
                  <li className="list-group-item bg-transparent px-0">There are many variations of passages of Lorem Ipsum
                    available.</li>
                    <li className="list-group-item bg-transparent px-0">There are many variations of passages
                      available.</li>
                </ul>
                <div className="buttons mt-4 d-flex flex-column flex-lg-row gap-3">
                  <a href="javascript:;" className="btn btn-lg btn-dark btn-ecomm px-5 py-3">Buy Now</a>
                  <a href="javascript:;" className="btn btn-lg btn-outline-dark btn-ecomm px-5 py-3">View Details</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
   </>
  )
}
