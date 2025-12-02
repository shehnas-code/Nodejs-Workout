// // READ FILE

const fs = require('fs');
fs.readFile('simple.txt', 'utf-8', function (err, data) {
    if (err) {
        console.error(err)
    }
    console.log("data",data)
});
// // write file
const fileContent="this is a new file created by express"
fs.writeFile('simple.txt', fileContent, (err) => {
    if (err) {
        console.log(err)
    }
    console.log("file created")
})
// rename

// fs.rename('new.txt', 'simple.txt', (err) => {
//     if (err) {
//         console.error('Error renaming file:', err)
//     } else {


//         console.log('File renamed successfully!');
//     }

// })
// update
