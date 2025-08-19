

const QuoteCard=()=>{
    const quotes = [
    { quote: "The future depends on what you do today.", author: "Mahatma Gandhi" },
    { quote: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { quote: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
    { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { quote: "Your limitation—it’s only your imagination.", author: "Unknown" },
    { quote: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
    { quote: "Great things never come from comfort zones.", author: "Unknown" },
    { quote: "Dream it. Wish it. Do it.", author: "Unknown" },
    { quote: "Success doesn’t just find you. You have to go out and get it.", author: "Unknown" }
   ];

   const quoteNum =  Math.floor(Math.random()*quotes.length)
   return(
    <div className="card  mx-4  text-center my-4 ">
         <div className="card-header  bg-dark-subtle">
             <h3>Quote of the Day</h3>
         </div>
         <div className="card-body py-3  fst-italic" >
             {quotes[quoteNum].quote}
         </div>
    </div>
   )
}


export default QuoteCard