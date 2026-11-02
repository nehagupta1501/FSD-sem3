const fs=require('fs');

fs.writeFile('async.txt','this filen is created asynchronously',(err)=>{
    if(err){
        console.error('error  exist' , err);
    }
    else{
        console.log('no error exist');
    }
});
fs.readFile('async.txt', (err,data) =>{
    if(err){
        console.error('error ocurred while reading file:',err);
    }
    else{
        console.log('data read from file:',err);
    }
} );

fs.appendFile('async.txt', (err) =>{
    if(err){
        console.log('error updating file:',err);
    }
    else{
        console.log('\n.file updated successfully!:');
    }
} );


fs.unlink('sample.txt', (err) =>{
    if(err){
        console.log('error deleting file:',err);
    }
    else{
        console.log('\n.file deleted successfully!:');
    }
} );



