import React from 'react'

export default function Home() {
  return (
    <div>
      <div id="carouselExample" class="carousel slide">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="https://th.bing.com/th/id/OIP.hpbaQc0i721_g0SRf_O4KAHaEI?w=313&h=180&c=7&r=0&o=7&pid=1.7&rm=3" 
      class="d-block w-100" ></img>
    </div>
    <div className="carousel-item">
      <img src="https://th.bing.com/th/id/OIP.RU41Bi_hJ8OS-XuVtD91LgHaEJ?w=311&h=180&c=7&r=0&o=7&pid=1.7&rm=3" 
      class="d-block w-100" ></img>
    </div>
    <div className="carousel-item">
      <img src="https://th.bing.com/th/id/OIP.SDC2ExftOtf7QJmZozPCzwHaEo?w=297&h=185&c=7&r=0&o=7&pid=1.7&rm=3"
      class="d-block w-100" ></img>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
    </div>
  )
}
