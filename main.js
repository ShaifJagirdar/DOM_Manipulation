document.addEventListener("DOMContentLoaded",function(){
    console.log("JS Loaded")
    let accesbtnclick = document.querySelector("#access_button")
    let our_access_msg = document.querySelector("#access_message")
    let count = 0;
    accesbtnclick.addEventListener("click",function(){
        console.log("Btn cliced")
        count ++;
        our_access_msg.textContent = "The button is clicked " + count
    })
})

//https://jsonplaceholder.typicode.com/todos/
// button click we will fetch the data from the url and increment the id to check on new API data
//0 {userId: 1, id: 1, title: 'delectus aut autem', completed: false}
document.addEventListener("DOMContentLoaded",function(){
    let readnext = document.querySelector("#nextapi")
    let readprev = document.querySelector('#prevapi')
    let showdata = document.querySelector("#apidata")
    let nextcurrentnum = 0, prevcurrentnumber = 0;
    readnext.addEventListener("click",function(){
        nextcurrentnum ++;
        fetch('https://jsonplaceholder.typicode.com/todos/')
        .then(rawdata => rawdata.json())
        .then(data => {
            data.forEach(elem => {
                if(nextcurrentnum == elem.userId){
                    showdata.textContent = "User ID is : " + elem.userId + " | id : " + elem.id + " | title : " + elem.title + " | Completed: " + elem.completed
                }
            });
        })
        .catch(error => {
            showdata.textContent = "Error occured when clicked on next" + error;
        })
        // showdata.textContent = "Next clicked";
    })
    readprev.addEventListener("click",function(){
        
        if(prevcurrentnumber != 0) prevcurrentnumber = nextcurrentnum;
        fetch('https://jsonplaceholder.typicode.com/todos/')
        .then(rawdata => rawdata.json())
        .then(data => {
            data.forEach(elem => {
                prevcurrentnumber = nextcurrentnum;
                if(prevcurrentnumber === 0){
                    prevcurrentnumber++
                    if(prevcurrentnumber == elem.userId){
                    showdata.textContent = "User ID is : " + elem.userId + " | id : " + elem.id + " | title : " + elem.title + " | Completed: " + elem.completed
                    }
                }
                else{
                    prevcurrentnumber = nextcurrentnum
                    prevcurrentnumber--
                    if(prevcurrentnumber == elem.userId){
                    showdata.textContent = "User ID is : " + elem.userId + " | id : " + elem.id + " | title : " + elem.title + " | Completed: " + elem.completed
                    }
                }
            })
        })
        // showdata.textContent = "Prev clicked"
    })
})

//Create the  image slider

document.addEventListener("DOMContentLoaded",function(){
    let readtheimage = document.getElementById("imagesloader");
    readtheimage.style.width = '250px'
    let nextimage = document.getElementById("nextimage")
    let previmage = document.getElementById("previmage")
    let count = 0;
    const image = [
        'https://images.pexels.com/photos/33600936/pexels-photo-33600936.jpeg',
        'https://images.pexels.com/photos/30449359/pexels-photo-30449359.jpeg',
        'https://images.pexels.com/photos/32613165/pexels-photo-32613165.jpeg',
        'https://images.pexels.com/photos/33562244/pexels-photo-33562244.jpeg'
    ]

    function showimage(){
        readtheimage.src = image[count]
        console.log("Current index", count)
    }
    
    nextimage.addEventListener("click",function(){
        count = (count + 1) % image.length
        //count = 0 + 1 % 4 remainder 1/4 remainer will be 1 = 0
        //count = 1 + 1%4 = 2%4 = 2
        //count = 2 + 1 % 4 = 3 %4 = 3
        //count = 3 +1 % 4 = 4 % 4
        console.log("Count value " + count)
    })
    previmage.addEventListener("click",function(){

        if(count == 0){
            count = 4
        }
        count --
        if(count == 1){
            readtheimage.setAttribute('src',image1)
        }
        else if(count == 2){
            readtheimage.setAttribute('src',image2)
        }
        else if(count == 3){
            readtheimage.setAttribute('src',image3)
        }
        else if(count == 4){
            readtheimage.setAttribute('src',image4)
        }
        console.log("count value prev " + count)

    })
})

//1
/*
1. count = 0
if count == 4
count = 0
count ++
click next count = 1
click next count = 2

click prev
if(count == 0) count = 4 
count --
*/