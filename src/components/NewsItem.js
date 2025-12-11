import React from 'react'

const  NewsItem =(props)=>{
  

   
    return (
      <div className='container my-3'>
        <div className="card" style= {{width : "18rem"}}>
  <img src={props.imageUrl} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{props.title}</h5>
    <p className="card-text">{props.description}</p>
    <p className="card-text text-danger"><small>Author is {props.author} Last updated {new Date (props.publishedAt).toGMTString()} ago</small></p>
    <a href={props.url} className="btn btn-primary">Read more</a>
  </div>
</div>
      </div>
    )
 
}

export default NewsItem
