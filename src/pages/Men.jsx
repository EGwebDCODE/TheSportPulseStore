const men = [
    {img:"https://th.bing.com/th/id/R.9b240cb080ec8e394376c93913719832?rik=%2fV2yme%2bxYj40uA&pid=ImgRaw&r=0",
     title:"Flying Car",
     description:"Zooms Super Electric Speed",
     id:1
    },
    {img:"https://tse2.mm.bing.net/th/id/OIP.xHzVvKd271fIqVm5pT1zPAHaE8?cb=thfc1falcon&rs=1&pid=ImgDetMain&o=7&rm=3",
     title:"Flying Motorbike",
     description:"It has a big thruster and you don't need to pedal",
     id:2
    },
    {img:"https://cdn1.i-scmp.com/sites/default/files/styles/1200x800/public/images/methode/2018/08/17/c1cdfc08-a1da-11e8-90bf-ccc49f9b020a_1280x720_170714.jpg?itok=-kh-piOl",
     title:"flying scooter",
     description:"Very fast, able to use on ground and motorised",
     id:3
    },
    {img:"https://googlegangs.com/wp-content/uploads/2019/04/flying-bike.jpg",
     title:"Blade-Propelled Bike",
     description:"Very fast, My favourite",
     id:4
    },
]

const buy = (productName)=>{
    alert(`${productName} added to Cart`);
}

const Men =()=>{
    return(
        <div className="container text-center my-3">
            <h1>Meny Sectory</h1>
            <div className='row my-5'>
                {men.map((product)=>(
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
export default Men