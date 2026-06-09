const About =()=>{
    return(
        <>
        <header className="text-center text-white p-2" style={{backgroundColor:"gray"}}>
            <h1 className='mb-2'>SportPulse</h1>
        </header>
        <br/><br/>
        <div className="text-center">
            <h2 className='my-2'>About SportPulse</h2>
            <img alt="Choo Choo Train" 
            src="https://thumbs.dreamstime.com/z/flying-passenger-train-future-concept-generative-ai-flying-passenger-train-future-concept-generative-271733164.jpg"
             className="img-fluid shadow rounded-3 object-fit-cover" width={300} height={300}/>
            <p className='mt-3'><strong>A right Description About our store</strong></p>
            <p>It is a very good store, Sells amazing things: Mr Colls<br/>
            Five stars ⭐⭐⭐⭐⭐: Mrs Green<br/>Overall Review: The items are amazing, very cool things, CHOO CHOO TRAINS ARE AMAZING</p>
        </div>
        </>
    )
}
export default About