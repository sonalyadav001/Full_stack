const server = require("http")
server.createServer((require,response)=>{
    if(require.url==='/')
        {
        response.write("This is my first page")
        }
    else
        if(require.url==="/About")
        {
            response.write("This is about page")

        }
        else
            if(require.url==="/Contact") 
                {
                    response.write("This is contact page")

                }   
             else{
                response.write("404 page not found")
             }    
})