const fs =require("fs")

const content1="this is a content \n nodejs awosome"

try {
    fs.writeFileSync("./output/test-sync.txt",content1)
    console.log("file writen sync");
} catch (error) {
    console.error(error.message)
}

const content2="this is a content \n nodejs awosome asyncronous"
fs.writeFileSync("./output/test-async.txt",content2,(error)=>{
    if(error){
        console.error(error.message)
    }
    else{
        console.log("file writen async");
    }
})