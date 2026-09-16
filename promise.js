const fs=require("fs").promises;

async function writeFile(){
    try{
        await fs.writeFile("promise.txt","hello students");
        console.log("file created and data eritten succesfully.");
    }
    catch
        (error)
        {
        console.log("error",error);
    }

}

writeFile();


async function renameFile(){
    try{
        await fs.rename("promise.txt","promise_new.txt");
        console.log("file renamed succesfully.");
    }
    catch
        (error)
        {
        console.log("error",error);
    }

}

renameFile();
