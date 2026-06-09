const Women =()=>{

    const women = [
    {img:"https://m.media-amazon.com/images/I/71vgWLqoEiL._AC_SL1495_.jpg",
     title:"bug Zapper ",
     description:"zaps bugs",
     id:1
    },
    {img:"https://i.natgeofe.com/n/88420695-3555-4f84-90be-8f7903a1a57e/01_58_51a_remotesite-2-frame-8_4x3.jpg",
     title:"Rocketship",
     description:"Very,Very,Very,Very,Very,Very,Very,Very,Very,Very,Very,Very,Very,Very,Very,Very, Fast",
     id:2
    },
    {img:"https://tse2.mm.bing.net/th/id/OIP.1m77FGhwlH3lHzpLH_YwnAHaLc?cb=thfc1falcon2&rs=1&pid=ImgDetMain&o=7&rm=3",
     title:"parrot friend",
     description:"cool",
     id:3
    },
    {img:"https://tse4.mm.bing.net/th/id/OIP.zIh_ZUis5ise_KZoY4ercAHaFb?cb=thfc1falcon2&rs=1&pid=ImgDetMain&o=7&rm=3",
     title:"A gun to shoot the cat that ate parrot",
     description:"very useful",
     id:4
    },
]

const buy = (productName)=>{
    alert(`${productName} added to Cart`);
}

    return(
    <div className="container text-center my-3">
        <h1>Womeny Sectory</h1>
               <div className='row my-5'>
                {women.map((product)=>(
                                    <div className="col-md-4 mb-3" key={product.id}>
                    <div className='card shadow-lg'>
                        <img alt={product.title} src={product.img} className="card-img-top"/>
                        <div className="card-body text-center">
                            <h5>{product.title}</h5>
                            <p>{product.description}</p>
                            <button className="btn btn-success" onClick={()=>buy(product.title)}>Add to Cart</button>
                            </div>
                    </div>
                </div>
                ))}
            </div>
    </div>
    )
}
export default Women