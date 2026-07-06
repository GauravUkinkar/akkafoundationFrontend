import React from 'react'
import "../styles/ourworks.scss"
import ComplexCard from './ComplexCard'
import HeroCard from './HeroCard'
import Ourworkcarousel from './Ourworkcarousel'
import BeforeFooter from './BeforeFooter'
const Ourworks = () => {
  return (
    <>
      <HeroCard align="row" url="https://images.unsplash.com/photo-1701528997210-2e29c5a52fec?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" desc="Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laudantium delectus at harum aliquam architecto veniam nihil consequatur explicabo aspernatur itaque ipsam atque unde nam omnis enim hic, modi iste accusantium?" span="span" title="mytitle" />
      <div className="work-carousel-parent parent">
        <div className="work-carousel-container container-small">
          <Ourworkcarousel />
        </div>
      </div>
      <BeforeFooter/>
    </>
  )
}

export default Ourworks