import React from 'react'
import CardComponent from '../components/CardComponent'

const CardsPages = () => {
  return (
    <div>
        <div className="row g-4">
        <div className="col-md-4">
           <CardComponent
            title="Лягушка 1"
            imageUrl="/images/лягушка1.jpg"
            description="Это самая крутая лягушечка 1"
            imageAlt="Лягушечка 1"/>
   </div>
         <div className="col-md-4">
             <CardComponent
            title="Лягушка 2"
            imageUrl="/images/лягушка 2.png"
            description="Это самая крутая лягушечка 2"
            imageAlt="Лягушечка 2"/>
     </div>
      <div className="col-md-4">
             <CardComponent
            title="Лягушка 2"
            imageUrl="/images/лягушка 2.png"
            description="Это самая крутая лягушечка 2"
            imageAlt="Лягушечка 2"/>
     </div>

     <div className="col-md-4">
            <CardComponent
            title="Лягушка 3"
            imageUrl="/images/лягушка 3.jpg"
            description="Это самая крутая лягушечка 3"
            imageAlt="Лягушечка 3"/>
      </div>
      <div className="col-md-4">
            <CardComponent
            title="Лягушка 3"
            imageUrl="/images/лягушка 3.jpg"
            description="Это самая крутая лягушечка 3"
            imageAlt="Лягушечка 3"/>
      </div>
      <div className="col-md-4">
            <CardComponent
            title="Лягушка 3"
            imageUrl="/images/лягушка 3.jpg"
            description="Это самая крутая лягушечка 3"
            imageAlt="Лягушечка 3"/>
      </div>
      <div className="col-md-4">
            <CardComponent
            title="Лягушка 3"
            imageUrl="/images/лягушка 3.jpg"
            description="Это самая крутая лягушечка 3"
            imageAlt="Лягушечка 3"/>
      </div>
      </div>
    </div>
  )
}

export default CardsPages